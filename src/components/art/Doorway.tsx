import { useId, type CSSProperties } from 'react'
import { images } from '../../content/images'
import { HERO_CROP, HERO_SIZES, HERO_WIDTHS } from '../../lib/seo'
import { cn } from '../../lib/cn'
import { Img } from '../ui/Img'
import { ThreadAnchor } from '../thread/KolamThread'

/*
 * The first screen's centrepiece: a temple doorway. Carved doors swing open on
 * the photograph inside, the arch is traced in brass and dotted like a kolam,
 * a bell sways under a lotus, jasmine and marigold hang in a toran, and two
 * diyas are lit beside a threshold kolam. All CSS-animated (see index.css), so
 * it plays from the pre-rendered HTML.
 *
 * SVG coordinates: the opening is 100 units wide and 133.33 tall (3:4), with
 * its semicircular top centred on (50, 50). The overlay extends 14 units either
 * side, 12 above and about 21 below, for the ornaments.
 */

const style = (vars: Record<string, string | number>, extra?: CSSProperties) => ({ ...vars, ...extra }) as CSSProperties
const n2 = (v: number) => v.toFixed(2)

/** Kolam dots chasing round the arch: up the left side, over the top, down the right. */
const ARCH_DOTS = (() => {
  const dots: [number, number][] = []
  const R = 60
  for (let y = 130; y > 50; y -= 10) dots.push([50 - R, y])
  for (let deg = 180; deg <= 360; deg += 15) {
    const t = (deg * Math.PI) / 180
    dots.push([50 + R * Math.cos(t), 50 + R * Math.sin(t)])
  }
  for (let y = 60; y <= 130; y += 10) dots.push([50 + R, y])
  return dots
})()

/** Two interlaced waves around seven dots: the classic threshold border. */
function wave(sign: 1 | -1): string {
  let d = ''
  for (let x = 1; x <= 99.001; x += 1.5) {
    const y = 144 + sign * 6 * Math.sin(((x - 1) * Math.PI) / 14)
    d += `${d ? 'L' : 'M'}${n2(x)} ${n2(y)}`
  }
  return d
}
const WAVE_A = wave(1)
const WAVE_B = wave(-1)
const THRESHOLD_DOTS = Array.from({ length: 7 }, (_, i) => 8 + i * 14)

/** Points along a quadratic swag, for marigolds. */
function swagPoint(p0: [number, number], c: [number, number], p1: [number, number], t: number): [number, number] {
  const u = 1 - t
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]
}
const SWAGS: { p0: [number, number]; c: [number, number]; p1: [number, number] }[] = [
  { p0: [50, -4], c: [24, 26], p1: [3.2, 23] },
  { p0: [50, -4], c: [76, 26], p1: [96.8, 23] },
]

function DoorPanel({ side }: { side: 'l' | 'r' }) {
  const left = side === 'l'
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-y-0 w-1/2 bg-[linear-gradient(180deg,#8a4520,#5a2a0f)]',
        left ? 'door-l left-0 border-r border-brass/60' : 'door-r right-0 border-l border-brass/60',
      )}
      style={style({ '--d': '220ms' })}
    >
      {/* Carved panels studded with brass */}
      {['top-[40%] h-[24%]', 'top-[68%] h-[26%]'].map((pos) => (
        <div
          key={pos}
          className={cn(
            'absolute border border-brass/50 bg-[radial-gradient(circle,rgb(250_223_152/0.9)_1.3px,transparent_1.7px)] [background-size:16px_16px] [background-position:center]',
            left ? 'left-[14%] right-[10%]' : 'left-[10%] right-[14%]',
            pos,
          )}
        >
          <div className="absolute inset-[5px] border border-brass/30" />
        </div>
      ))}
      {/* Ring pull */}
      <span className={cn('absolute top-[62%] h-4 w-4 rounded-full border-2 border-brass-light sm:h-5 sm:w-5', left ? 'right-[6%]' : 'left-[6%]')} />
    </div>
  )
}

export function Doorway({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const flame = `flame-${id}`
  const halo = `halo-${id}`

  return (
    <div className={cn('relative aspect-[3/4]', className)}>
      {/* Lamplight behind the doorway */}
      <div
        aria-hidden="true"
        className="hero-in absolute -inset-[22%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(234_168_30/0.24),rgb(228_150_126/0.1)_55%,transparent)]"
        style={style({ '--d': '0ms' })}
      />

      {/* The opening: photograph, then the doors in front of it */}
      <div className="absolute inset-0 overflow-hidden rounded-t-full bg-forest [perspective:1400px]">
        <Img photo={images.hero} crop={HERO_CROP} widths={HERO_WIDTHS} sizes={HERO_SIZES} priority className="hero-image" />
        <div aria-hidden="true" className="absolute inset-0 shadow-[inset_0_0_70px_rgb(23_59_29/0.6)]" />
        <DoorPanel side="l" />
        <DoorPanel side="r" />
      </div>

      <svg
        aria-hidden="true"
        viewBox="-14 -12 128 166"
        className="pointer-events-none absolute -left-[14%] -top-[9%] h-[124.5%] w-[128%] overflow-visible"
      >
        <defs>
          <linearGradient id={flame} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="var(--color-marigold)" />
            <stop offset="0.55" stopColor="#F6C453" />
            <stop offset="1" stopColor="#FFF4D6" />
          </linearGradient>
          <radialGradient id={halo}>
            <stop offset="0" stopColor="#F6C453" stopOpacity="0.6" />
            <stop offset="1" stopColor="#F6C453" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Arch, traced in brass */}
        <path
          className="draw"
          pathLength={1}
          d="M-4 133.33 V50 A54 54 0 0 1 104 50 V133.33"
          fill="none"
          stroke="var(--color-brass-light)"
          strokeWidth="0.45"
          strokeLinecap="round"
          style={style({ '--d': '120ms' }, { animationDuration: '2.4s' })}
        />
        <g fill="var(--color-brass-light)">
          {ARCH_DOTS.map(([x, y], i) => (
            <circle key={i} className="pop" cx={n2(x)} cy={n2(y)} r="0.85" style={style({ '--d': '420ms', '--i': i, '--stagger': '32ms' })} />
          ))}
        </g>

        {/* Lotus at the apex */}
        <g className="bloom-in" style={style({ '--d': '1050ms' })} fill="var(--color-brass-light)">
          <path d="M50 -5 C47.6 -7.5 48 -10.5 50 -12 C52 -10.5 52.4 -7.5 50 -5 Z" />
          <path d="M50 -5 C46.5 -5.6 44.2 -7.8 44 -10.2 C46.8 -9.6 49 -7.6 50 -5 Z" opacity="0.8" />
          <path d="M50 -5 C53.5 -5.6 55.8 -7.8 56 -10.2 C53.2 -9.6 51 -7.6 50 -5 Z" opacity="0.8" />
        </g>

        {/* Toran: jasmine strings with marigolds, hung from the apex */}
        <g className="fade-down" style={style({ '--d': '1250ms' })}>
          <g className="sway">
            {SWAGS.map((s, i) => {
              const d = `M${s.p0[0]} ${s.p0[1]} Q${s.c[0]} ${s.c[1]} ${s.p1[0]} ${s.p1[1]}`
              const mid = swagPoint(s.p0, s.c, s.p1, 0.55)
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke="var(--color-leaf)" strokeWidth="0.3" />
                  <path d={d} fill="none" stroke="#FBF7EC" strokeWidth="1.5" strokeDasharray="0 2.1" strokeLinecap="round" />
                  <path
                    d={`M${n2(mid[0])} ${n2(mid[1])} v7`}
                    fill="none"
                    stroke="#FBF7EC"
                    strokeWidth="1.3"
                    strokeDasharray="0 1.9"
                    strokeLinecap="round"
                  />
                  <circle cx={n2(mid[0])} cy={n2(mid[1] + 8.6)} r="1.6" fill="var(--color-marigold)" />
                  {[0.28, 0.55, 0.82].map((t) => {
                    const [x, y] = swagPoint(s.p0, s.c, s.p1, t)
                    return (
                      <g key={t}>
                        <circle cx={n2(x)} cy={n2(y)} r="1.75" fill="var(--color-marigold)" />
                        <circle cx={n2(x)} cy={n2(y)} r="0.75" fill="#B9561C" />
                      </g>
                    )
                  })}
                </g>
              )
            })}
          </g>
        </g>

        {/* Temple bell */}
        <g className="fade-down" style={style({ '--d': '1150ms' })}>
          <g className="swing" style={{ animationDelay: '-0.6s' }}>
            <path d="M50 -4 V9.6" stroke="var(--color-brass-light)" strokeWidth="0.35" />
            <path
              d="M46.6 15.6 C46.6 11.6 48 10 50 9.6 C52 10 53.4 11.6 53.4 15.6 Z"
              fill="var(--color-brass)"
              stroke="var(--color-brass-light)"
              strokeWidth="0.25"
            />
            <path d="M45.8 15.7 H54.2" stroke="var(--color-brass-light)" strokeWidth="0.55" strokeLinecap="round" />
            <circle cx="50" cy="16.7" r="0.8" fill="var(--color-brass-light)" />
          </g>
        </g>

        {/* Threshold kolam */}
        <g fill="none" stroke="var(--color-brass-light)" strokeWidth="0.4" strokeLinecap="round">
          <path className="draw" pathLength={1} d={WAVE_A} style={style({ '--d': '1350ms' })} />
          <path className="draw" pathLength={1} d={WAVE_B} style={style({ '--d': '1500ms' })} />
        </g>
        <g fill="var(--color-ivory)">
          {THRESHOLD_DOTS.map((x, i) => (
            <circle key={x} className="pop" cx={x} cy="144" r="0.95" style={style({ '--d': '1300ms', '--i': i, '--stagger': '70ms' })} />
          ))}
        </g>

        {/* Diyas */}
        {[-7, 107].map((x, i) => (
          <g key={x} className="pop" style={style({ '--d': `${1650 + i * 120}ms` })}>
            <circle className="glow" cx={x} cy="127" r="8" fill={`url(#${halo})`} />
            <path
              className="flame"
              d={`M${x} 123.6 C${x - 1.7} 126.2 ${x - 1.9} 128.6 ${x} 129.6 C${x + 1.9} 128.6 ${x + 1.7} 126.2 ${x} 123.6 Z`}
              fill={`url(#${flame})`}
            />
            <path
              d={`M${x - 5.6} 130.2 C${x - 4.6} 134.8 ${x + 4.6} 134.8 ${x + 5.6} 130.2 Z`}
              fill="var(--color-terracotta)"
              stroke="var(--color-brass-light)"
              strokeWidth="0.25"
            />
            <path d={`M${x - 2} 134.4 H${x + 2}`} stroke="var(--color-brass-light)" strokeWidth="0.5" strokeLinecap="round" />
          </g>
        ))}
      </svg>

      {/* The kolam thread begins at the threshold kolam on wide screens. On phones the text sits
          below the doorway, so it starts at the left diya and drops into the margin instead. */}
      <ThreadAnchor kind="start" className="left-1/2 top-[108%] hidden lg:block" />
      <ThreadAnchor kind="start" className="-left-[7%] top-[101%] lg:hidden" />
      <ThreadAnchor kind="via" className="left-[calc(6px_-_(100vw_-_100%)/2)] top-[calc(101%_+_44px)] lg:hidden" />
    </div>
  )
}
