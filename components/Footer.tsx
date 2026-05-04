export default function Footer() {
  return (
    <footer className="border-t border-ink-700/50 bg-ink-950 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="text-3xl">🌑</span>
          <p className="font-display text-2xl text-ink-100 italic">
            "I don't belong in their world… but I still want to stay in it."
          </p>
          <p className="font-mono text-xs text-ink-400 uppercase tracking-widest mt-4">
            — Nani, Chapter One
          </p>
          <div className="w-16 h-px bg-ink-600 my-4" />
          <p className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">
            A dark psychological manga · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}