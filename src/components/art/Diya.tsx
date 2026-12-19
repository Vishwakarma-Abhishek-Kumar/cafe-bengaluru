import { useId } from 'react'
import { cn } from '../../lib/cn'

/** A lit clay lamp, its flame flickering (CSS: .flame, .glow). */
export function Diya({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn('h-8 w-8 overflow-visible', className)}>
      <defs>
        <linearGradient id={`df-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--color-marigold)" />
          <stop offset="0.55" stopColor="#F6C453" />
          <stop offset="1" stopColor="#FFF4D6" />
        </linearGradient>
        <radialGradient id={`dh-${id}`}>
          <stop offset="0" stopColor="#F6C453" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F6C453" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="glow" cx="12" cy="8" r="9" fill={`url(#dh-${id})`} />
      <path className="flame" d="M12 2.5 C9.8 6 9.5 9 12 10.6 C14.5 9 14.2 6 12 2.5 Z" fill={`url(#df-${id})`} />
      <path d="M3.5 12 C5 18.5 19 18.5 20.5 12 Z" fill="var(--color-terracotta)" stroke="var(--color-brass-light)" strokeWidth="0.6" />
      <path d="M9 18.6 H15" stroke="var(--color-brass-light)" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  )
}
