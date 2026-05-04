import Link from 'next/link'
import { Character } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CharacterCard({ character }: { character: Character }) {
  if (!character) return null

  const name = getMetafieldValue(character.metadata?.name) || character.title
  const role = getMetafieldValue(character.metadata?.role)
  const personality = getMetafieldValue(character.metadata?.personality)
  const themeColor = getMetafieldValue(character.metadata?.theme_color) || '#d4a574'
  const portrait = character.metadata?.portrait

  return (
    <Link href={`/characters/${character.slug}`} className="group block">
      <article className="relative overflow-hidden bg-ink-900 panel-border vignette transition-all duration-500 hover:scale-[1.02]">
        <div className="aspect-[3/4] overflow-hidden bg-ink-800 relative">
          {portrait?.imgix_url ? (
            <img
              src={`${portrait.imgix_url}?w=800&h=1066&fit=crop&auto=format,compress`}
              alt={name}
              width={400}
              height={533}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-ink-500 font-display text-6xl">
              ?
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
          <div
            className="absolute top-4 right-4 w-3 h-3 rounded-full shadow-lg"
            style={{ backgroundColor: themeColor, boxShadow: `0 0 20px ${themeColor}` }}
          />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-display text-3xl text-ink-50 mb-1 text-shadow-dramatic">
            {name}
          </h3>
          {role && (
            <p className="font-hand text-lg text-amber-glow mb-2">
              {role}
            </p>
          )}
          {personality && (
            <p className="font-mono text-xs text-ink-300 uppercase tracking-widest line-clamp-2">
              {personality}
            </p>
          )}
        </div>
      </article>
    </Link>
  )
}