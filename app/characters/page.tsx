import { getCharacters } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CharacterCard from '@/components/CharacterCard'

export default async function CharactersPage() {
  const characters = await getCharacters()

  return (
    <>
      <Navigation />
      <main className="bg-ink-950 min-h-screen pt-32 pb-24 ink-texture grain-overlay">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-amber-glow mb-4">
              ── Dramatis Personae ──
            </div>
            <h1 className="font-display text-6xl md:text-7xl text-ink-50 mb-6 text-shadow-dramatic">
              The Cast
            </h1>
            <p className="font-display text-xl text-ink-300 italic max-w-2xl mx-auto">
              Five souls bound by fate, secrets, and the quiet weight of being seen.
            </p>
          </div>

          {characters.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-mono text-sm text-ink-400 uppercase tracking-widest">
                No characters found
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {characters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}