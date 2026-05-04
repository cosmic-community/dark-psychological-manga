import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-ink-950/80 backdrop-blur-md border-b border-ink-700/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <span className="text-2xl">🌑</span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg text-ink-50 tracking-wide">Nani</span>
            <span className="font-mono text-[10px] text-ink-300 uppercase tracking-widest">a psychological manga</span>
          </div>
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className="font-mono text-xs uppercase tracking-widest text-ink-200 hover:text-amber-glow transition">
            Home
          </Link>
          <Link href="/characters" className="font-mono text-xs uppercase tracking-widest text-ink-200 hover:text-amber-glow transition">
            Characters
          </Link>
          <Link href="/panels" className="font-mono text-xs uppercase tracking-widest text-ink-200 hover:text-amber-glow transition">
            Panels
          </Link>
        </div>
      </div>
    </nav>
  )
}