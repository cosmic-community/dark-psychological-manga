import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden ink-texture grain-overlay">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-[60%] bg-gradient-radial from-amber-fade/10 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-ink-950 via-ink-950/80 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-32 text-center">
        <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-8 animate-flicker">
          ── Chapter One ──
        </div>
        
        <h1 className="font-display text-7xl md:text-9xl font-light text-ink-50 mb-6 text-shadow-dramatic leading-none">
          Nani
        </h1>
        
        <div className="font-hand text-2xl md:text-3xl text-amber-glow mb-12 animate-fade-in">
          a psychological manga
        </div>
        
        <p className="font-display text-xl md:text-2xl text-ink-200 italic max-w-2xl mx-auto leading-relaxed mb-4">
          "I don't belong in their world…
        </p>
        <p className="font-display text-xl md:text-2xl text-ink-200 italic max-w-2xl mx-auto leading-relaxed mb-12">
          but I still want to stay in it."
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/panels"
            className="group relative font-mono text-xs uppercase tracking-[0.3em] text-ink-50 px-8 py-4 border border-amber-glow/40 hover:border-amber-glow hover:bg-amber-glow/10 transition-all duration-500"
          >
            <span className="relative z-10">Read the Story</span>
          </Link>
          <Link
            href="/characters"
            className="font-mono text-xs uppercase tracking-[0.3em] text-ink-200 hover:text-amber-glow px-8 py-4 transition-colors"
          >
            Meet the Characters →
          </Link>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] text-ink-400 uppercase tracking-widest animate-flicker">
        ↓ Scroll to enter
      </div>
    </section>
  )
}