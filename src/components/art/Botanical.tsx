import type { CSSProperties } from 'react'
import { m } from 'motion/react'
import { cn, EASE_SILK } from '../../lib/cn'

const LEAF = 'M0 0 C7 -9 23 -11 36 -3 C23 3 8 4 0 0 Z'

/** A hand-drawn curry leaf sprig that draws itself when it scrolls into view. */
export function CurryLeafSprig({ className, delay = 0 }: { className?: string; delay?: number }) {
  // Leaflets sit alternately along a gently curving stem.
  const leaves = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 1) / 10
    const x = 20 + t * 150
    const y = 210 - t * 190 + Math.sin(t * Math.PI) * 18
    const side = i % 2 === 0 ? 1 : -1
    const angle = -52 + side * 48
    const scale = 1 - t * 0.35
    return { x, y, angle, scale, key: i }
  })

  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    shown: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.6, ease: EASE_SILK, delay: delay + i * 0.08 },
    }),
  }

  return (
    <m.svg
      aria-hidden="true"
      viewBox="0 0 200 230"
      className={cn('pointer-events-none', className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <m.path d="M14 224 C50 180 92 120 178 14" variants={draw} custom={0} />
        {leaves.map((leaf) => (
          <g key={leaf.key} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`}>
            <m.path d={LEAF} variants={draw} custom={leaf.key + 1} />
            <m.path d="M2 0 C12 -3 22 -4 32 -3" variants={draw} custom={leaf.key + 1.5} strokeWidth="0.6" />
          </g>
        ))}
      </g>
    </m.svg>
  )
}

/** A loose spray of brass motifs that drift slowly in the hero. */
export function FloatingMotif({ variant, className, style }: { variant: 'star' | 'leaf' | 'dots'; className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={cn('pointer-events-none float-slow', className)} style={style}>
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        {variant === 'star' && (
          <>
            <path d="M20 4 C22 14 26 18 36 20 C26 22 22 26 20 36 C18 26 14 22 4 20 C14 18 18 14 20 4 Z" />
            <circle cx="20" cy="20" r="2" fill="currentColor" />
          </>
        )}
        {variant === 'leaf' && (
          <>
            <path d="M6 34 C8 18 18 8 34 6 C32 22 22 32 6 34 Z" />
            <path d="M6 34 L28 12" />
          </>
        )}
        {variant === 'dots' && (
          <g fill="currentColor" stroke="none">
            <circle cx="20" cy="8" r="1.6" />
            <circle cx="8" cy="20" r="1.6" />
            <circle cx="32" cy="20" r="1.6" />
            <circle cx="20" cy="32" r="1.6" />
            <circle cx="20" cy="20" r="1.6" />
          </g>
        )}
      </g>
    </svg>
  )
}
