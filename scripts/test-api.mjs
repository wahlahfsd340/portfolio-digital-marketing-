const base = process.env.TEST_BASE_URL || 'http://localhost:3100'

const valid = {
  fullName: 'Test Person',
  email: 'test@example.com',
  company: 'Example Ltd',
  website: 'https://example.com',
  service: 'SEO & Organic Growth',
  budget: '$25k – $50k',
  description: 'We need a complete growth programme for a new product launch.',
}

const invalid = { ...valid, email: 'not-an-email', budget: 'nope', description: 'short' }

for (const [label, payload] of [['invalid', invalid], ['valid', valid]]) {
  const response = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  console.log(label, response.status, await response.text())
}
