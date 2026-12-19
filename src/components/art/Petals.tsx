import type { CSSProperties } from 'react'
import { cn } from '../../lib/cn'

type Petal = { left: string; size: number; kind: 'marigold' | 'jasmine'; dur: number; delay: number; dx: number; rot: number; wide?: boolean }

/** Fixed values (not random) so the server and browser render the same markup. */
const PETALS: Petal[] = [
  { left: '5%', size: 10, kind: 'marigold', dur: 17, delay: -2, dx: 60, rot: 420 },
  { left: '13%', size: 7, kind: 'jasmine', dur: 14, delay: -9, dx: -40, rot: 300 },
  { left: '22%', size: 9, kind: 'marigold', dur: 19, delay: -5, dx: 30, rot: 520, wide: true },
  { left: '31%', size: 6, kind: 'jasmine', dur: 13, delay: -1, dx: 50, rot: 260 },
  { left: '41%', size: 11, kind: 'marigold', dur: 20, delay: -12, dx: -70, rot: 480, wide: true },
  { left: '49%', size: 7, kind: 'jasmine', dur: 15, delay: -6, dx: 40, rot: 340 },
  { left: '58%', size: 8, kind: 'marigold', dur: 16, delay: -3, dx: -30, rot: 400 },
  { left: '66%', size: 6, kind: 'jasmine', dur: 12, delay: -8, dx: 60, rot: 280, wide: true },
  { left: '75%', size: 10, kind: 'marigold', dur: 18, delay: -14, dx: -50, rot: 500 },
  { left: '83%', size: 7, kind: 'jasmine', dur: 14, delay: -4, dx: 30, rot: 320, wide: true },
  { left: '91%', size: 9, kind: 'marigold', dur: 17, delay: -10, dx: -60, rot: 460 },
  { left: '97%', size: 6, kind: 'jasmine', dur: 13, delay: -7, dx: -20, rot: 300, wide: true },
]

/** Marigold and jasmine petals drifting down, as they do at a festival doorway. */
export function Petals({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className={cn(
            'petal',
            p.wide && 'hidden sm:block',
            p.kind === 'marigold'
              ? 'rounded-[65%_0] bg-[radial-gradient(circle_at_30%_30%,#f3b452,#d9772a)]'
              : 'rounded-[50%_50%_50%_50%/62%_62%_38%_38%] bg-[#fbf7ec]',
          )}
          style={
            {
              left: p.left,
              width: p.size,
              height: p.kind === 'marigold' ? p.size : p.size * 1.5,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
              '--dx': `${p.dx}px`,
              '--rot': `${p.rot}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
