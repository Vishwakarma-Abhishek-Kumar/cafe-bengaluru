import { useId } from 'react'
import { cn } from '../../lib/cn'

/**
 * A pulli-kolam lattice: dots joined by looping lines, the threshold drawings
 * made each morning outside South Indian homes. Drawn in currentColor.
 */
export function KolamField({ className, size = 44 }: { className?: string; size?: number }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className={cn('pointer-events-none absolute', className)} width="100%" height="100%">
      <defs>
        <pattern id={`kolam-${id}`} width={size} height={size} patternUnits="userSpaceOnUse" viewBox="0 0 44 44">
          <g fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
            <path d="M22 7 C31 7 37 13 37 22 C37 31 31 37 22 37 C13 37 7 31 7 22 C7 13 13 7 22 7 Z" />
            <path d="M22 13 C26 17 26 27 22 31 C18 27 18 17 22 13 Z" />
            <path d="M13 22 C17 18 27 18 31 22 C27 26 17 26 13 22 Z" />
            <path d="M9 0 A9 9 0 0 1 0 9 M35 0 A9 9 0 0 0 44 9 M0 35 A9 9 0 0 1 9 44 M44 35 A9 9 0 0 0 35 44" />
          </g>
          <g fill="currentColor">
            <circle cx="22" cy="22" r="1.3" />
            <circle cx="0" cy="0" r="1.3" />
            <circle cx="44" cy="0" r="1.3" />
            <circle cx="0" cy="44" r="1.3" />
            <circle cx="44" cy="44" r="1.3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#kolam-${id})`} />
    </svg>
  )
}

/** A running border of waves and dots, like the edge of a kolam or a temple frieze. */
export function KolamBorder({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className={cn('block h-4 w-full', className)} preserveAspectRatio="none">
      <defs>
        <pattern id={`border-${id}`} width="32" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 8 Q8 0 16 8 T32 8" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="8" cy="12" r="1.1" fill="currentColor" />
          <circle cx="24" cy="4" r="1.1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill={`url(#border-${id})`} />
    </svg>
  )
}

/** A tiny four-dot kolam mark used before section labels. */
export function KolamDot({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={cn('h-3.5 w-3.5 shrink-0', className)}>
      <path
        d="M8 2 C11 5 11 11 8 14 C5 11 5 5 8 2 Z M2 8 C5 5 11 5 14 8 C11 11 5 11 2 8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
    </svg>
  )
}

/** Brass rule with a lotus-bud centre. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 16" className={cn('h-4 w-40', className)}>
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M0 8 H62 M98 8 H160" />
        <path d="M80 1 C86 5 86 11 80 15 C74 11 74 5 80 1 Z" />
        <path d="M68 8 C72 4 76 5 78 8 C76 11 72 12 68 8 Z M92 8 C88 4 84 5 82 8 C84 11 88 12 92 8 Z" />
      </g>
      <circle cx="58" cy="8" r="1.4" fill="currentColor" />
      <circle cx="102" cy="8" r="1.4" fill="currentColor" />
    </svg>
  )
}
