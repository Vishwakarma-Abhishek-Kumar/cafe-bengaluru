import { m } from 'motion/react'
import { cn, EASE_EXPO } from '../../lib/cn'

const rings: { count: number; r: number; size: number; color: string; opacity: number; offset?: number }[] = [
  { count: 8, r: 30, size: 2.6, color: 'var(--color-ivory)', opacity: 0.85 },
  { count: 16, r: 39, size: 1.9, color: 'var(--color-terracotta)', opacity: 0.75, offset: Math.PI / 16 },
  { count: 24, r: 47, size: 1.5, color: 'var(--color-ivory)', opacity: 0.85 },
]

/** All the dots of one ring as a single path (two half-circle arcs per dot), to keep the DOM small. */
function ringPath(count: number, radius: number, size: number, offset = 0): string {
  let d = ''
  for (let i = 0; i < count; i++) {
    const a = offset + (i / count) * Math.PI * 2
    const x = 50 + radius * Math.cos(a) - size
    const y = 50 + radius * Math.sin(a)
    d += `M${x.toFixed(2)} ${y.toFixed(2)}a${size} ${size} 0 1 0 ${size * 2} 0a${size} ${size} 0 1 0 ${-size * 2} 0`
  }
  return d
}

const PATHS = rings.map((ring) => ({ ...ring, d: ringPath(ring.count, ring.r, ring.size, ring.offset) }))

/** Concentric rings of rangoli dots that bloom behind an icon as it scrolls in. */
export function RangoliRing({ className }: { className?: string }) {
  return (
    <m.div
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.6, ease: EASE_EXPO, delay: 0.2 }}
    >
      <svg viewBox="0 0 100 100" className="spin-slow h-full w-full [animation-duration:60s]">
        <circle cx="50" cy="50" r="22" fill="rgb(255 248 236 / 0.35)" />
        {PATHS.map((ring) => (
          <path key={ring.r} d={ring.d} fill={ring.color} opacity={ring.opacity} />
        ))}
      </svg>
    </m.div>
  )
}
