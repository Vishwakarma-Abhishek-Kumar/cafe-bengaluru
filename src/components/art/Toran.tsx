import { useId } from 'react'
import { cn } from '../../lib/cn'

/**
 * A festival toran: mango leaves and swags of jasmine with marigolds, hung
 * across a doorway. Tiled as an SVG pattern in pixel units, so it repeats
 * across any width without stretching.
 */
export function Toran({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const swag = 'M0 6 Q110 50 220 6'
  return (
    <svg aria-hidden="true" className={cn('pointer-events-none block h-14 w-full', className)}>
      <defs>
        <pattern id={`toran-${id}`} width="220" height="56" patternUnits="userSpaceOnUse">
          <path d={swag} fill="none" stroke="var(--color-leaf)" strokeWidth="0.8" />
          <path d={swag} fill="none" stroke="#FBF7EC" strokeWidth="4.6" strokeDasharray="0 6.6" strokeLinecap="round" />
          <path d="M110 34 V47" fill="none" stroke="#FBF7EC" strokeWidth="3.8" strokeDasharray="0 5.4" strokeLinecap="round" />
          <circle cx="110" cy="28" r="5.6" fill="var(--color-marigold)" />
          <circle cx="110" cy="28" r="2.4" fill="#B9561C" />
          <circle cx="110" cy="51" r="3.4" fill="var(--color-marigold)" />
          {[0, 220].map((x) => (
            <g key={x}>
              <path d={`M${x} 4 C${x - 7} 13 ${x - 6} 25 ${x} 32 C${x + 6} 25 ${x + 7} 13 ${x} 4 Z`} fill="var(--color-leaf)" />
              <path d={`M${x} 6 V29`} stroke="#3f5a30" strokeWidth="0.7" />
              <circle cx={x} cy="4" r="4.2" fill="var(--color-marigold)" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="56" fill={`url(#toran-${id})`} />
    </svg>
  )
}
