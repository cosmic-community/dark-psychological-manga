// app/characters/[slug]/page.tsx
import { getCharacter, getMangaPanels, getMetafieldValue } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PanelCard from '@/components/PanelCard'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const character = await getCharacter(slug)

  if (!character) {
    notFound()
  }

  const allPanels = await getMangaPanels()
  const characterPanels = allPanels.filter((panel) =>
    panel.metadata?.featured_characters?.some((c) => c.id === character.id)
  )

  const name = getMetafieldValue(character.metadata?.name) || character.title
  const role = getMetafieldValue(character.metadata?.role)
  const personality = getMetafieldValue(character.metadata?.personality)
  const relationship = getMetafieldValue(character.metadata?.relationship)
  const backstory = getMetafieldValue(character.metadata?.backstory)
  const themeColor = getMetafieldValue(character.metadata?.theme_color) || '#d4a574'
  const portrait = character.metadata?.portrait

  return (
    <>
      <Navigation />
      <main className="bg-ink-950 min-h-screen pt-24">
        {/* Hero with portrait */}
        <section className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
            <div className="relative bg-ink-900 vignette overflow-hidden">
              {portrait?.imgix_url ? (
                <img
                  src={`${portrait.imgix_url}?w=1400&h=1800&fit=crop&auto=format,compress`}
                  alt={name}
                  width={700}
                  height={900}
                  className="w-full h-full object-cover grayscale-[15%]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-ink-600 font-display text-9xl">
                  ?
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-950/40" />
            </div>

            <div className="relative flex items-center px-8 lg:px-16 py-16 ink-texture grain-overlay">
              <div className="max-w-xl">
                <Link
                  href="/characters"
                  className="font-mono text-xs uppercase tracking-widest text-ink-400 hover:text-amber-glow transition mb-8 inline-block"
                >
                  ← Back to Cast
                </Link>

                <div
                  className="w-16 h-1 mb-6"
                  style={{ backgroundColor: themeColor, boxShadow: `0 0 20px ${themeColor}` }}
                />

                <h1 className="font-display text-7xl md:text-8xl text-ink-50 mb-3 text-shadow-dramatic leading-none">
                  {name}
                </h1>

                {role && (
                  <p className="font-hand text-3xl text-amber-glow mb-8">
                    {role}
                  </p>
                )}

                {personality && (
                  <div className="mb-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400 mb-2">
                      Personality
                    </div>
                    <p className="font-display text-xl text-ink-100 italic leading-relaxed">
                      {personality}
                    </p>
                  </div>
                )}

                {relationship && (
                  <div className="mb-6 pl-4 border-l-2" style={{ borderColor: themeColor }}>
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400 mb-2">
                      Relationship to Nani
                    </div>
                    <p className="font-body text-base text-ink-200 leading-relaxed">
                      {relationship}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Backstory */}
        {backstory && (
          <section className="py-24 px-6 ink-texture">
            <div className="max-w-3xl mx-auto">
              <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-6 text-center">
                ── Backstory ──
              </div>
              <div className="font-display text-xl text-ink-200 leading-relaxed italic whitespace-pre-line">
                {backstory}
              </div>
            </div>
          </section>
        )}

        {/* Featured Panels */}
        {characterPanels.length > 0 && (
          <section className="py-24 px-6 bg-ink-900/30">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-3">
                  ── Featured In ──
                </div>
                <h2 className="font-display text-5xl text-ink-50">
                  Panels
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {characterPanels.map((panel, idx) => (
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