import Link from 'next/link'
import Navigation from '@/components/Navigation'

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="bg-ink-950 min-h-screen flex items-center justify-center px-6 ink-texture grain-overlay">
        <div className="text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-6">
            ── Reality.exe has stopped responding ──
          </div>
          <h1 className="font-display text-8xl md:text-9xl text-ink-50 mb-6 text-shadow-dramatic animate-glitch">
            404
          </h1>
          <p className="font-display text-2xl text-ink-200 italic mb-12 max-w-md mx-auto">
            "This page bent out of existence… like a thought that never quite formed."
          </p>
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.3em] text-ink-50 px-8 py-4 border border-amber-glow/40 hover:border-amber-glow hover:bg-amber-glow/10 transition-all"
          >
            Return Home
          </Link>
        </div>
      </main>
    </>
  )
}