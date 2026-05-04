// app/panels/[slug]/page.tsx
import { getMangaPanel, getMangaPanels, getMetafieldValue } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function PanelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const panel = await getMangaPanel(slug)

  if (!panel) {
    notFound()
  }

  const allPanels = await getMangaPanels()
  const currentIndex = allPanels.findIndex((p) => p.id === panel.id)
  const prevPanel = currentIndex > 0 ? allPanels[currentIndex - 1] : null
  const nextPanel = currentIndex < allPanels.length - 1 ? allPanels[currentIndex + 1] : null

  const panelTitle = getMetafieldValue(panel.metadata?.panel_title) || panel.title
  const order = panel.metadata?.panel_order
  const scene = getMetafieldValue(panel.metadata?.scene_description)
  const narration = getMetafieldValue(panel.metadata?.narration)
  const mood = getMetafieldValue(panel.metadata?.mood)
  const lighting = getMetafieldValue(panel.metadata?.lighting_style)
  const image = panel.metadata?.panel_image
  const featuredCharacters = panel.metadata?.featured_characters || []

  return (
    <>
      <Navigation />
      <main className="bg-ink-950 min-h-screen pt-24">
        {/* Hero Image */}
        <section className="relative bg-ink-900">
          <div className="max-w-6xl mx-auto">
            <div className="relative aspect-[16/10] overflow-hidden vignette">
              {image?.imgix_url ? (
                <img
                  src={`${image.imgix_url}?w=2400&h=1500&fit=crop&auto=format,compress`}
                  alt={panelTitle}
                  width={1200}
                  height={750}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-ink-600 font-display text-9xl">
                  ◯
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
              <div className="absolute top-6 left-6">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-glow bg-ink-950/80 px-4 py-2 backdrop-blur-sm border border-amber-glow/30">
                  Panel {order || currentIndex + 1}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-6 py-16 ink-texture">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/panels"
              className="font-mono text-xs uppercase tracking-widest text-ink-400 hover:text-amber-glow transition mb-8 inline-block"
            >
              ← All Panels
            </Link>

            <h1 className="font-display text-5xl md:text-6xl text-ink-50 mb-8 text-shadow-dramatic leading-tight">
              {panelTitle}
            </h1>

            <div className="flex flex-wrap gap-3 mb-12">
              {mood && (
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400">Mood:</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber-glow border border-amber-glow/30 px-3 py-1">
                    {mood}
                  </span>
                </div>
              )}
              {lighting && (
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400">Lighting:</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-200 border border-ink-600 px-3 py-1">
                    {lighting}
                  </span>
                </div>
              )}
            </div>

            {narration && (
              <blockquote className="relative my-12 pl-8 border-l-2 border-amber-glow">
                <p className="font-display text-2xl md:text-3xl text-amber-glow italic leading-relaxed">
                  "{narration}"
                </p>
              </blockquote>
            )}

            {scene && (
              <div className="mb-12">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400 mb-4">
                  Scene
                </div>
                <p className="font-display text-xl text-ink-200 leading-relaxed whitespace-pre-line">
                  {scene}
                </p>
              </div>
            )}

            {featuredCharacters.length > 0 && (
              <div className="mb-12 pt-8 border-t border-ink-700">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400 mb-6">
                  Featured Characters
                </div>
                <div className="flex flex-wrap gap-4">
                  {featuredCharacters.map((char) => {
                    const charName = getMetafieldValue(char.metadata?.name) || char.title
                    const themeColor = getMetafieldValue(char.metadata?.theme_color) || '#d4a574'
                    return (
                      <Link
                        key={char.id}
                        href={`/characters/${char.slug}`}
                        className="group flex items-center gap-3 bg-ink-900 hover:bg-ink-800 border border-ink-700 hover:border-amber-glow/40 px-4 py-3 transition-all"
                      >
                        {char.metadata?.portrait?.imgix_url && (
                          <img
                            src={`${char.metadata.portrait.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                            alt={charName}
                            width={40}
                            height={40}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <div className="font-display text-lg text-ink-50 group-hover:text-amber-glow transition">
                            {charName}
                          </div>
                          <div
                            className="w-8 h-px mt-1"
                            style={{ backgroundColor: themeColor }}
                          />
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Navigation */}
        <section className="px-6 py-12 border-t border-ink-700/50 bg-ink-900/30">
          <div className="max-w-3xl mx-auto grid grid-cols-2 gap-4">
            {prevPanel ? (
              <Link
                href={`/panels/${prevPanel.slug}`}
                className="group block p-6 bg-ink-900 border border-ink-700 hover:border-amber-glow/40 transition-all"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400 mb-2">
                  ← Previous Panel
                </div>
                <div className="font-display text-xl text-ink-100 group-hover:text-amber-glow transition">
                  {getMetafieldValue(prevPanel.metadata?.panel_title) || prevPanel.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextPanel ? (
              <Link
                href={`/panels/${nextPanel.slug}`}
                className="group block p-6 bg-ink-900 border border-ink-700 hover:border-amber-glow/40 transition-all text-right"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400 mb-2">
                  Next Panel →
                </div>
                <div className="font-display text-xl text-ink-100 group-hover:text-amber-glow transition">
                  {getMetafieldValue(nextPanel.metadata?.panel_title) || nextPanel.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}