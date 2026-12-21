import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-obsidian px-6 text-center text-paper">
      <div>
        <p className="eyebrow text-accent">404 / Off the map</p>
        <h1 className="display mt-4 text-6xl">NOTHING HERE.</h1>
        <p className="lead mx-auto mt-5 max-w-md">That page does not exist. The good stuff is back at the start.</p>
        <Link href="/" className="btn btn-solid mt-8"><span>Back home</span></Link>
      </div>
    </div>
  )
}
