import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { buildThread, THREAD_COLORS, type ThreadGeometry, type ThreadKind } from '../../lib/thread-geometry'
import { whenIntroDone } from '../../lib/intro'
import { cn } from '../../lib/cn'

/** An invisible point the thread passes through. Place it inside a positioned section. */
export function ThreadAnchor({ kind, className }: { kind: ThreadKind; className?: string }) {
  return <span aria-hidden="true" data-thread={kind} className={cn('pointer-events-none absolute h-px w-px', className)} />
}

/** A point along a stroke: `l` is its length so far, `reach` the deepest y reached up to it. */
type Row = { l: number; x: number; y: number; reach: number }

/** How far down the screen the tip of the thread sits while you scroll. */
const TIP_AT = 0.74
/** A dot that has switched on stays on until the line is this far short of it, so it can't flicker. */
const MARK_HOLD = 6
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** The last row whose `key` is at most `value`, interpolated towards the next one. */
function lookup(rows: Row[], key: 'l' | 'reach', value: number, out: 'l' | 'reach'): number {
  if (!rows.length || value < rows[0][key]) return rows.length ? rows[0][out] : 0
  let lo = 0
  let hi = rows.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (rows[mid][key] <= value) lo = mid
    else hi = mid - 1
  }
  const a = rows[lo]
  const b = rows[lo + 1]
  if (!b || b[key] <= a[key]) return a[out]
  return a[out] + ((b[out] - a[out]) * (value - a[key])) / (b[key] - a[key])
}

/** The position `l` pixels along a stroke. */
function pointAt(rows: Row[], l: number): { x: number; y: number } | null {
  if (!rows.length) return null
  let lo = 0
  let hi = rows.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (rows[mid].l <= l) lo = mid
    else hi = mid - 1
  }
  const a = rows[lo]
  const b = rows[Math.min(lo + 1, rows.length - 1)]
  const t = b.l > a.l ? Math.min(1, (l - a.l) / (b.l - a.l)) : 0
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

/**
 * The kolam thread overlay. It sits over <main>, rebuilds its route when the
 * layout changes, and follows the scroll both ways: it draws on as you scroll
 * down and draws back as you scroll up.
 */
export function KolamThread() {
  const id = useId().replace(/:/g, '')
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const tipRefs = useRef<(SVGGElement | null)[]>([])
  const markRefs = useRef<(SVGElement | null)[]>([])
  const [geo, setGeo] = useState<ThreadGeometry | null>(null)

  const s = useRef({
    /** The main thread, end to end: `l` counts along every main segment in turn. */
    rows: [] as Row[],
    /** Each segment on its own, main and branch alike: `l` counts from the segment's start. */
    segRows: [] as Row[][],
    /** Main segment: where it starts along the thread. Branch: how far the thread must be drawn before it starts. */
    starts: [] as number[],
    lengths: [] as number[],
    isBranch: [] as boolean[],
    visible: [] as number[],
    marks: [] as { seg: number; l: number }[],
    marksOn: [] as boolean[],
    total: 0,
    shown: 0,
    target: 0,
    raf: 0,
    armed: false,
    reduced: false,
  }).current

  // Build the route once the browser is idle (it is not needed until the intro is over), and
  // rebuild it whenever <main> changes size: fonts arriving, a section pinning, a resize.
  useEffect(() => {
    const root = svgRef.current?.parentElement
    if (!root) return
    let timer = 0
    let builtFor = ''
    const sizeOf = () => `${root.clientWidth}x${root.offsetHeight}`
    const rebuild = () => {
      builtFor = sizeOf()
      setGeo(buildThread(root))
    }
    const schedule = () => {
      if (!builtFor || sizeOf() === builtFor) return
      clearTimeout(timer)
      timer = window.setTimeout(rebuild, 150)
    }
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(rebuild, { timeout: 2500 })
      : window.setTimeout(rebuild, 600)
    const ro = new ResizeObserver(schedule)
    ro.observe(root)
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else clearTimeout(idle)
      clearTimeout(timer)
      ro.disconnect()
    }
  }, [])

  // Build lookup tables, length along each stroke → position and depth, from the samples the
  // geometry already computed. Only the total lengths come from the browser, so the dashes line up exactly.
  useIsoLayoutEffect(() => {
    if (!geo) return
    const rows: Row[] = []
    const segRows: Row[][] = []
    const starts: number[] = []
    const lengths: number[] = []
    const scales: number[] = []
    const isBranch: boolean[] = []
    let start = 0
    let reach = -Infinity
    geo.segments.forEach((seg, i) => {
      const el = pathRefs.current[i]
      const len = el ? el.getTotalLength() : seg.length
      const scale = seg.length > 0 ? len / seg.length : 1
      lengths[i] = len
      scales[i] = scale
      if (el) el.style.strokeDasharray = `${len} ${len + 20}`
      let own = -Infinity
      segRows[i] = seg.samples.map((p) => {
        own = Math.max(own, p.y)
        return { l: p.l * scale, x: p.x, y: p.y, reach: own }
      })
      if (seg.branch) {
        isBranch[i] = true
        starts[i] = (starts[seg.branch.parent] ?? 0) + seg.branch.at * (scales[seg.branch.parent] ?? 1)
      } else {
        isBranch[i] = false
        starts[i] = start
        for (const r of segRows[i]) {
          reach = Math.max(reach, r.y)
          rows.push({ l: start + r.l, x: r.x, y: r.y, reach })
        }
        start += len
      }
    })

    // Each dot and bloom switches on when its own stroke reaches the nearest point to it.
    const marks = geo.marks.map((m) => {
      let best = Infinity
      let seg = 0
      let l = 0
      segRows.forEach((own, i) => {
        for (const r of own) {
          const dd = (r.x - m.x) ** 2 + (r.y - m.y) ** 2
          if (dd < best) {
            best = dd
            seg = i
            l = r.l
          }
        }
      })
      return { seg, l }
    })

    s.rows = rows
    s.segRows = segRows
    s.starts = starts
    s.lengths = lengths
    s.isBranch = isBranch
    s.visible = lengths.map(() => 0)
    s.total = start
    s.marks = marks
    // Elements can be reused for different marks after a rebuild: start from a clean slate.
    markRefs.current.forEach((el) => el?.classList.remove('is-on'))
    s.marksOn = marks.map(() => false)
    s.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    s.shown = s.reduced ? start : s.armed ? lookup(rows, 'reach', currentReach(), 'l') : 0
    s.target = s.shown
    paint()
  }, [geo])

  // Follow the scroll. Waits for the intro and the doorway to finish opening first.
  useEffect(() => {
    let timer = 0
    const cancel = whenIntroDone(() => {
      timer = window.setTimeout(() => {
        s.armed = true
        update()
      }, 900)
    })
    const onScroll = () => update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancel()
      clearTimeout(timer)
      cancelAnimationFrame(s.raf)
      s.raf = 0
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  /** How deep into <main> the tip should be: a fixed point down the screen. */
  function currentReach(): number {
    const root = svgRef.current?.parentElement
    if (!root) return -Infinity
    return -root.getBoundingClientRect().top + window.innerHeight * TIP_AT
  }

  function update() {
    if (!s.rows.length || s.reduced || !s.armed) return
    const target = lookup(s.rows, 'reach', currentReach(), 'l')
    if (target === s.target) return
    s.target = target
    if (!s.raf) s.raf = requestAnimationFrame(tick)
  }

  function tick() {
    s.raf = 0
    const diff = s.target - s.shown
    s.shown = Math.abs(diff) < 0.75 ? s.target : s.shown + diff * 0.12
    paint()
    if (s.shown !== s.target) s.raf = requestAnimationFrame(tick)
  }

  function paint() {
    // A branch is drawn to the same depth as the thread, once the thread has reached the split.
    const depth = s.isBranch.includes(true) ? lookup(s.rows, 'l', s.shown, 'reach') : 0
    s.lengths.forEach((len, i) => {
      const visible = s.isBranch[i]
        ? s.shown >= s.starts[i]
          ? Math.min(len, lookup(s.segRows[i], 'reach', depth, 'l'))
          : 0
        : Math.min(len, Math.max(0, s.shown - s.starts[i]))
      s.visible[i] = visible
      const el = pathRefs.current[i]
      if (el) el.style.strokeDashoffset = String(len - visible)

      const tip = tipRefs.current[i]
      if (!tip) return
      const p = visible > 0.5 && visible < len - 0.5 ? pointAt(s.segRows[i], visible) : null
      if (p) {
        tip.style.opacity = '1'
        for (const c of Array.from(tip.children) as SVGCircleElement[]) {
          c.setAttribute('cx', String(p.x))
          c.setAttribute('cy', String(p.y))
        }
      } else tip.style.opacity = '0'
    })
    s.marks.forEach((m, i) => {
      const visible = s.visible[m.seg] ?? 0
      const on = visible > 0.5 && visible >= m.l - (s.marksOn[i] ? MARK_HOLD : 1)
      if (on !== s.marksOn[i]) {
        s.marksOn[i] = on
        markRefs.current[i]?.classList.toggle('is-on', on)
      }
    })
  }

  const stroke = `url(#thread-${id})`
  const stops = geo?.stops.length ? geo.stops : [{ offset: 0, color: THREAD_COLORS.light }]
  // Where the thread passes behind a photograph: everything except those strips.
  const clip = geo?.hides.length ? `url(#thread-clip-${id})` : undefined

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-hidden will-change-transform [contain:strict]"
    >
      {geo ? (
        <>
          <defs>
            <linearGradient id={`thread-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geo.height}>
              {stops.map((st, i) => (
                <stop key={i} offset={st.offset} stopColor={st.color} />
              ))}
            </linearGradient>
            {clip ? (
              <clipPath id={`thread-clip-${id}`} clipPathUnits="userSpaceOnUse">
                <path
                  clipRule="evenodd"
                  d={
                    `M-50 -50H${geo.width + 50}V${geo.height + 50}H-50Z` +
                    geo.hides.map((h) => `M${h.x} ${h.y}h${h.w}v${h.h}h${-h.w}Z`).join('')
                  }
                />
              </clipPath>
            ) : null}
          </defs>
          <g
            fill="none"
            stroke={stroke}
            strokeWidth={geo.width < 1024 ? 1.25 : 1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            clipPath={clip}
          >
            {geo.segments.map((seg, i) => (
              <path
                key={i}
                ref={(el) => {
                  pathRefs.current[i] = el
                }}
                d={seg.d}
                strokeDasharray="1 1000000"
                strokeDashoffset="2"
              />
            ))}
          </g>
          {geo.marks.map((m, i) =>
            m.kind === 'dot' ? (
              <circle
                key={i}
                ref={(el) => {
                  markRefs.current[i] = el
                }}
                className="thread-mark"
                cx={m.x}
                cy={m.y}
                r={m.r}
                fill={stroke}
              />
            ) : (
              <g key={i} transform={`translate(${m.x} ${m.y})`}>
                <g
                  ref={(el) => {
                    markRefs.current[i] = el
                  }}
                  className="thread-mark"
                >
                  <Bloom r={m.r} ring={stroke} />
                </g>
              </g>
            ),
          )}
          {/* A glowing tip on each strand that is part-way drawn */}
          <g clipPath={clip}>
            {geo.segments.map((_, i) => (
              <g
                key={i}
                ref={(el) => {
                  tipRefs.current[i] = el
                }}
                style={{ opacity: 0 }}
              >
                <circle r={geo.width < 1024 ? 6 : 8} fill={stroke} opacity="0.22" />
                <circle r={geo.width < 1024 ? 2.4 : 3} fill={stroke} />
              </g>
            ))}
          </g>
        </>
      ) : null}
    </svg>
  )
}

/** A small rangoli flower: marigold and turmeric petals around a leaf-green centre. */
function Bloom({ r, ring }: { r: number; ring: string }) {
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy={-r * 0.56}
          rx={r * 0.24}
          ry={r * 0.46}
          transform={`rotate(${i * 45})`}
          fill={i % 2 ? 'var(--color-turmeric)' : 'var(--color-terracotta)'}
        />
      ))}
      <circle r={r * 0.26} fill="var(--color-leaf)" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = ((i + 0.5) / 8) * Math.PI * 2
        return <circle key={`d${i}`} cx={Math.cos(a) * r * 1.3} cy={Math.sin(a) * r * 1.3} r={r * 0.11} fill={ring} />
      })}
    </>
  )
}
