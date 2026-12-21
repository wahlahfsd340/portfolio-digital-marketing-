'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="grid min-h-screen place-items-center bg-obsidian px-6 text-center text-paper">
      <div>
        <p className="eyebrow text-accent">Something broke</p>
        <h1 className="display mt-4 text-5xl">WE&apos;LL FIX IT.</h1>
        <p className="lead mx-auto mt-5 max-w-md">An unexpected error interrupted the experience. Try again — nothing was submitted.</p>
        <button type="button" className="btn btn-solid mt-8" onClick={reset}><span>Try again</span></button>
      </div>
    </div>
  )
}
