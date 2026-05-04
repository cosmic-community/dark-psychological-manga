import { getCharacters, getMangaPanels } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import CharacterCard from '@/components/CharacterCard'
import PanelCard from '@/components/PanelCard'
import Link from 'next/link'

export default async function HomePage() {
  const [characters, panels] = await Promise.all([
    getCharacters(),
    getMangaPanels()
  ])

  const featuredCharacters = characters.slice(0, 5)
  const featuredPanels = panels.slice(0, 4)

  return (
    <>
      <Navigation />
      <main className="bg-ink-950">
        <HeroSection />

        {/* Story Prologue */}
        <section className="relative py-32 px-6 ink-texture grain-overlay">
          <div className="max-w-3xl mx-auto text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-6">
              ── Prologue ──
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-ink-50 mb-12 text-shadow-dramatic">
              An empty classroom.<br />
              <span className="text-amber-glow italic">Fading sunlight.</span>
            </h2>
            <div className="space-y-6 font-display text-xl md:text-2xl text-ink-200 leading-relaxed italic">
              <p>
                A teenage boy sits alone after school. The room is empty except for fading sunlight coming through broken window blinds.
              </p>
              <p>
                He looks calm on the outside, but inside his mind is unstable and deep. He hears voices of doubt and fate whispering in his thoughts.
              </p>
              <p className="text-amber-glow/90">
                Then — a small distortion appears in the air near his hand. Like reality bending for a split second.
              </p>
            </div>
          </div>
        </section>

        {/* Characters Section */}
        {featuredCharacters.length > 0 && (
          <section className="relative py-24 px-6 bg-ink-900/30">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-3">
                    ── The Cast ──
                  </div>
                  <h2 className="font-display text-5xl text-ink-50">
                    Characters
                  </h2>
                </div>
                <Link
                  href="/characters"
                  className="hidden md:block font-mono text-xs uppercase tracking-widest text-ink-300 hover:text-amber-glow transition"
                >
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {featuredCharacters.map((character) => (
                  <CharacterCard key={character.id} character={character} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Panels Section */}
        {featuredPanels.length > 0 && (
          <section className="relative py-24 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-3">
                    ── The Story ──
                  </div>
                  <h2 className="font-display text-5xl text-ink-50">
                    Manga Panels
                  </h2>
                </div>
                <Link
                  href="/panels"
                  className="hidden md:block font-mono text-xs uppercase tracking-widest text-ink-300 hover:text-amber-glow transition"
                >
                  Read All →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredPanels.map((panel, idx) => (
                  <PanelCard key={panel.id} panel={panel} index={idx} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}