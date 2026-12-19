import { useEffect, useState, type CSSProperties } from 'react'
import { site } from '../../config/site'
import { introPending, whenIntroDone } from '../../lib/intro'

/*
 * A pulli kolam drawn the way it is drawn at a threshold each morning: first
 * the grid of dots, then one line looping around them, then the colour.
 * The geometry is computed once here, rendered into the pre-built HTML, and
 * animated by CSS (see .kolam-intro in index.css), so it plays before React loads.
 */

const C = 100
const r1 = (n: number) => n.toFixed(1)

/** Rose curve r = a·cos(4θ): eight petals around the centre. */
function rosePath(a: number, samples = 240): string {
  let d = ''
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2
    const r = a * Math.cos(4 * t)
    d += `${i ? 'L' : 'M'}${r1(C + r * Math.cos(t))} ${r1(C + r * Math.sin(t))}`
  }
  return d
}

/** Epitrochoid: a looping border, like the sikku lines that run round the outer dots. */
const RING = { R: 80, r: 5, d: 9 }
function ringPoint(t: number): [number, number] {
  const { R, r, d } = RING
  const k = (R + r) / r
  return [(R + r) * Math.cos(t) - d * Math.cos(k * t), (R + r) * Math.sin(t) - d * Math.sin(k * t)]
}
function ringPath(samples = 640): string {
  let d = ''
  for (let i = 0; i <= samples; i++) {
    const [x, y] = ringPoint((i / samples) * Math.PI * 2)
    d += `${i ? 'L' : 'M'}${r1(C + x)} ${r1(C + y)}`
  }
  return d
}

/** Where each small loop of the ring crosses itself, so a dot can sit inside it. */
function loopCentreRadius(): number {
  let prev = ringPoint(0.0005)[1]
  for (let t = 0.001; t < Math.PI / 16; t += 0.0005) {
    const [x, y] = ringPoint(t)
    if (prev < 0 && y >= 0) return (RING.R + RING.r - RING.d + x) / 2
    prev = y
  }
  return RING.R
}

type Dot = { x: number; y: number; r: number }
function ringOf(count: number, radius: number, offset: number, r: number): Dot[] {
  return Array.from({ length: count }, (_, i) => {
    const a = offset + (i / count) * Math.PI * 2
    return { x: C + radius * Math.cos(a), y: C + radius * Math.sin(a), r }
  })
}

const ROSE = rosePath(62)
const RING_D = ringPath()
const DOTS: Dot[] = [
  { x: C, y: C, r: 2.4 },
  ...ringOf(8, 34, 0, 1.9),
  ...ringOf(8, 52, Math.PI / 8, 1.9),
  ...ringOf(16, loopCentreRadius(), 0, 1.5),
  ...ringOf(16, 89, Math.PI / 16, 1.6),
]

const PETAL_LONG = 'M100 100 C104.5 91 104.5 80 100 72 C95.5 80 95.5 91 100 100 Z'
const PETAL_SHORT = 'M100 100 C102.8 94.5 102.8 88 100 83.5 C97.2 88 97.2 94.5 100 100 Z'

const d = (ms: number, extra?: CSSProperties): CSSProperties => ({ '--d': `${ms}ms`, ...extra }) as CSSProperties

export function KolamIntro() {
  // Rendered into the HTML so it can play before hydration; removed once it has finished.
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (!introPending()) {
      setGone(true)
      return
    }
    let timer = 0
    const cancel = whenIntroDone(() => {
      timer = window.setTimeout(() => setGone(true), 1200)
    })
    return () => {
      cancel()
      clearTimeout(timer)
    }
  }, [])

  if (gone) return null

  return (
    <div className="kolam-intro text-ivory">
      <div aria-hidden="true" className="flex flex-col items-center px-6">
        <svg viewBox="0 0 200 200" className="h-[min(62vmin,22rem)] w-[min(62vmin,22rem)] overflow-visible">
          <g fill="none" stroke="var(--color-brass-light)" strokeLinecap="round" strokeLinejoin="round">
            <path className="draw" pathLength={1} d={ROSE} strokeWidth="1.1" style={d(300, { animationDuration: '1.3s' })} />
            <path className="draw" pathLength={1} d={RING_D} strokeWidth="0.9" style={d(450, { animationDuration: '1.4s' })} />
          </g>
          <g fill="var(--color-ivory)">
            {DOTS.map((dot, i) => (
              <circle key={i} className="pop" cx={r1(dot.x)} cy={r1(dot.y)} r={dot.r} style={{ '--d': '80ms', '--i': i } as CSSProperties} />
            ))}
          </g>
          {/* Rangoli colour, filled in last */}
          <g className="bloom-in" style={d(1100)}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={`l${i}`} d={PETAL_LONG} fill="var(--color-terracotta)" transform={`rotate(${i * 45} 100 100)`} />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <path key={`s${i}`} d={PETAL_SHORT} fill="var(--color-turmeric)" transform={`rotate(${22.5 + i * 45} 100 100)`} />
            ))}
            <circle cx="100" cy="100" r="7.5" fill="var(--color-leaf)" />
            <circle cx="100" cy="100" r="3" fill="var(--color-ivory)" />
          </g>
        </svg>

        <p className="hero-fade mt-10 font-serif text-[2.4rem] leading-none sm:text-5xl" style={d(950)}>
          Cafe <em className="italic text-brass-light">Bengaluru</em>
        </p>
        <p lang="kn" className="hero-fade mt-3 font-kannada text-base text-ivory/90" style={d(1080)}>
          ಕೆಫೆ ಬೆಂಗಳೂರು
        </p>
        <p className="hero-fade eyebrow mt-6 text-[0.62rem] text-brass-light" style={d(1180)}>
          {site.address.locality} · {site.address.city}
        </p>
      </div>

      <button
        type="button"
        data-intro-skip
        className="hero-fade eyebrow absolute bottom-6 right-6 rounded-full border border-ivory/25 px-4 py-2.5 text-[0.62rem] text-ivory/90 transition-colors hover:border-brass-light hover:text-brass-light"
        style={d(500)}
      >
        Skip intro
      </button>
    </div>
  )
}
