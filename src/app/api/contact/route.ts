import { randomUUID } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validation'

export const runtime = 'nodejs'

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'wasifwahlah@gmail.com'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    )
  }

  const submission = {
    id: randomUUID(),
    ...parsed.data,
    receivedAt: new Date().toISOString(),
    source: 'wasif-wahlah-portfolio',
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim()
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
        signal: AbortSignal.timeout(8000),
      })
      if (!response.ok) throw new Error(`Webhook responded ${response.status}`)
    } catch {
      return NextResponse.json(
        { ok: false, message: `Delivery failed. Please email ${email} directly so your brief is not lost.` },
        { status: 502 },
      )
    }
  }

  try {
    const directory = path.join(process.cwd(), '.data')
    const file = path.join(directory, 'submissions.json')
    await mkdir(directory, { recursive: true })
    let records: unknown[] = []
    try {
      const current = await readFile(file, 'utf8')
      const parsedFile = JSON.parse(current)
      if (Array.isArray(parsedFile)) records = parsedFile
    } catch {
      records = []
    }
    records.push(submission)
    await writeFile(file, JSON.stringify(records, null, 2), 'utf8')
  } catch {
    return NextResponse.json(
      { ok: false, message: `I could not save your brief. Please email ${email} directly.` },
      { status: 500 },
    )
  }

  return NextResponse.json(
    { ok: true, id: submission.id, message: 'Thanks — your brief is in. I reply within two business days.' },
    { status: 201 },
  )
}

export async function GET() {
  return NextResponse.json({ ok: false, message: 'Use POST to submit an inquiry.' }, { status: 405, headers: { Allow: 'POST' } })
}
