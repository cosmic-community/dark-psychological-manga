import { getMangaPanels } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PanelCard from '@/components/PanelCard'

export default async function PanelsPage() {
  const panels = await getMangaPanels()

  return (
    <>
      <Navigation />
      <main className="bg-ink-950 min-h-screen pt-32 pb-24 ink-texture grain-overlay">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-4">
              ── Read in Order ──
            </div>
            <h1 className="font-display text-6xl md:text-7xl text-ink-50 mb-6 text-shadow-dramatic">
              The Panels
            </h1>
            <p className="font-display text-xl text-ink-300 italic max-w-2xl mx-auto">
              A sequence of moments — quiet, fractured, and bending at the edges.
            </p>
          </div>

          {panels.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-mono text-sm text-ink-400 uppercase tracking-widest">
                No panels found
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {panels.map((panel, idx) => (
                <PanelCard key={panel.id} panel={panel} index={idx} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}