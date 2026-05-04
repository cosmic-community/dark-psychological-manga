import Link from 'next/link'
import { MangaPanel } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PanelCard({ panel, index }: { panel: MangaPanel; index: number }) {
  if (!panel) return null

  const panelTitle = getMetafieldValue(panel.metadata?.panel_title) || panel.title
  const order = panel.metadata?.panel_order
  const scene = getMetafieldValue(panel.metadata?.scene_description)
  const narration = getMetafieldValue(panel.metadata?.narration)
  const mood = getMetafieldValue(panel.metadata?.mood)
  const image = panel.metadata?.panel_image

  return (
    <Link href={`/panels/${panel.slug}`} className="group block">
      <article className="relative overflow-hidden bg-ink-900 panel-border transition-all duration-700 hover:shadow-[0_30px_80px_rgba(212,165,116,0.15)]">
        <div className="aspect-[16/10] overflow-hidden bg-ink-800 relative">
          {image?.imgix_url ? (
            <img
              src={`${image.imgix_url}?w=1600&h=1000&fit=crop&auto=format,compress`}
              alt={panelTitle}
              width={800}
              height={500}
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-ink-500 font-display text-7xl">
              ◯
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950/90" />
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-glow bg-ink-950/80 px-3 py-1 backdrop-blur-sm">
              Panel {order || index + 1}
            </span>
            {mood && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-200 bg-ink-950/80 px-3 py-1 backdrop-blur-sm">
                {mood}
              </span>
            )}
          </div>
        </div>
        <div className="p-6 space-y-3">
          <h3 className="font-display text-2xl text-ink-50 group-hover:text-amber-glow transition-colors">
            {panelTitle}
          </h3>
          {scene && (
            <p className="font-body text-sm text-ink-300 line-clamp-2 leading-relaxed">
              {scene}
            </p>
          )}
          {narration && (
            <p className="font-hand text-lg text-amber-glow/80 italic line-clamp-2 border-l-2 border-amber-glow/30 pl-3">
              "{narration}"
            </p>
          )}
        </div>
      </article>
    </Link>
  )
}