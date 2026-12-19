/**
 * Geometry for the kolam thread: one continuous line that is drawn down the
 * page as you scroll (and drawn back as you scroll up), looping into kolam
 * knots, a dosa-batter spiral, a temple arch around the story photo and a
 * coffee pour, and ending at the map pin. The arch is the one place it divides:
 * a second strand runs down the arch's far side while the thread carries on.
 *
 * The route is never hard-coded in pixels. Sections place invisible anchors
 * (`data-thread="..."`), and the path is rebuilt from wherever those anchors
 * are in the live layout, so it fits every screen size. Anchors hidden with
 * `display: none` are skipped, which lets phones and desktops take different routes.
 */

export type ThreadKind = 'start' | 'via' | 'resume' | 'knot' | 'spiral' | 'arch' | 'pour' | 'end'

export type ThreadMark = { kind: 'dot' | 'bloom'; x: number; y: number; r: number }
export type ThreadStop = { offset: number; color: string }
/** A point along the thread, `l` pixels from the start of its segment. */
export type ThreadSample = { x: number; y: number; l: number }
export type ThreadSegment = {
  d: string
  /**
   * Points every few pixels, computed while the path is built. Asking the
   * browser for them instead (getPointAtLength) costs hundreds of milliseconds
   * on a phone, which would block the page.
   */
  samples: ThreadSample[]
  length: number
  /** Set on a strand that splits off the thread: it leaves segment `parent` at `at` pixels along it. */
  branch?: { parent: number; at: number }
}
export type ThreadRect = { x: number; y: number; w: number; h: number }
export type ThreadGeometry = {
  width: number
  height: number
  /** Each subpath is its own <path>, because dash patterns restart at every subpath. */
  segments: ThreadSegment[]
  marks: ThreadMark[]
  /** Hard-edged vertical gradient stops so the line reads on light, dark and terracotta sections. */
  stops: ThreadStop[]
  /** Areas where the thread passes behind something (a photograph) and is not drawn. */
  hides: ThreadRect[]
}

type P = { x: number; y: number }
type Anchor = { kind: ThreadKind; el: HTMLElement; x: number; y: number; w: number; h: number }

const DOWN: P = { x: 0, y: 1 }
/** Spacing of the samples, in pixels. */
const STEP = 6

/** Line colour for each section theme (see data-theme on sections). */
export const THREAD_COLORS: Record<string, string> = {
  /** Cream sections: an ochre between the logo's saffron and its lettering brown. */
  light: '#9A6210',
  /** The logo-green hero and map: turmeric, brighter than saffron so it reads on green. */
  dark: '#F2C14E',
  /** The coffee-brown section: logo saffron. */
  coffee: '#EAA81E',
  /** The saffron Why Us section: the lettering brown. */
  saffron: '#7E3C18',
}

const f = (n: number) => String(Math.round(n * 10) / 10)

function unit(x: number, y: number): P | null {
  const len = Math.hypot(x, y)
  return len < 1e-6 ? null : { x: x / len, y: y / len }
}

/**
 * Position of `el` inside `root`, from offsetTop/offsetLeft. Unlike
 * getBoundingClientRect this ignores transforms, so parallax and reveal
 * animations never knock the thread out of place.
 */
function offsetWithin(el: HTMLElement, root: HTMLElement): P {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== root) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  if (node === root) return { x, y }
  // `root` was not an offsetParent on the way up: both offsets are page-relative.
  const base = offsetWithin(root, document.body)
  return { x: x - base.x, y: y - base.y }
}

/** Writes SVG path data and, alongside it, the sample points used to draw it on scroll. */
class Pen {
  segments: ThreadSegment[] = []
  cur: P | null = null
  tan: P = DOWN
  /** Horizontal limits for curve control points, so no curve swings off the side of the page. */
  minX = -Infinity
  maxX = Infinity
  private d = ''
  private samples: ThreadSample[] = []
  private len = 0
  /** Strands split off the current segment, written out after it. */
  private pending: { d: string; samples: ThreadSample[]; length: number; at: number }[] = []

  private sample(p: P) {
    const last = this.samples[this.samples.length - 1]
    if (last) this.len += Math.hypot(p.x - last.x, p.y - last.y)
    this.samples.push({ x: p.x, y: p.y, l: this.len })
  }

  move(p: P) {
    this.end()
    this.d = `M${f(p.x)} ${f(p.y)}`
    this.cur = p
    this.tan = DOWN
    this.samples = [{ x: p.x, y: p.y, l: 0 }]
    this.len = 0
  }
  line(p: P) {
    const a = this.cur
    if (!a) return this.move(p)
    this.tan = unit(p.x - a.x, p.y - a.y) ?? this.tan
    this.d += `L${f(p.x)} ${f(p.y)}`
    const n = Math.max(1, Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / STEP))
    for (let i = 1; i <= n; i++) this.sample({ x: a.x + ((p.x - a.x) * i) / n, y: a.y + ((p.y - a.y) * i) / n })
    this.cur = p
  }
  cubic(c1: P, c2: P, p: P) {
    const a = this.cur
    if (!a) return this.move(p)
    this.tan = unit(p.x - c2.x, p.y - c2.y) ?? unit(p.x - c1.x, p.y - c1.y) ?? this.tan
    this.d += `C${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(p.x)} ${f(p.y)}`
    const chord = Math.hypot(p.x - a.x, p.y - a.y)
    const net = Math.hypot(c1.x - a.x, c1.y - a.y) + Math.hypot(c2.x - c1.x, c2.y - c1.y) + Math.hypot(p.x - c2.x, p.y - c2.y)
    const n = Math.max(2, Math.ceil((chord + net) / 2 / STEP))
    for (let i = 1; i <= n; i++) {
      const t = i / n
      const u = 1 - t
      const w0 = u * u * u
      const w1 = 3 * u * u * t
      const w2 = 3 * u * t * t
      const w3 = t * t * t
      this.sample({ x: w0 * a.x + w1 * c1.x + w2 * c2.x + w3 * p.x, y: w0 * a.y + w1 * c1.y + w2 * c2.y + w3 * p.y })
    }
    this.cur = p
  }
  /** A circular arc round centre `c` from angle a0 to a1 (radians; at most half a turn). */
  arc(c: P, r: number, a0: number, a1: number) {
    const sweep = a1 > a0 ? 1 : 0
    const end = { x: c.x + r * Math.cos(a1), y: c.y + r * Math.sin(a1) }
    this.d += `A${f(r)} ${f(r)} 0 0 ${sweep} ${f(end.x)} ${f(end.y)}`
    const n = Math.max(2, Math.ceil((r * Math.abs(a1 - a0)) / STEP))
    for (let i = 1; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n
      this.sample({ x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a) })
    }
    this.cur = end
    this.tan = sweep ? { x: -Math.sin(a1), y: Math.cos(a1) } : { x: Math.sin(a1), y: -Math.cos(a1) }
  }
  /**
   * Draw a strand that splits off here (`draw` uses this pen), then carry on
   * from the split point as if it had not been drawn.
   */
  branch(draw: () => void) {
    const start = this.cur
    if (!start) return
    const main = { d: this.d, samples: this.samples, len: this.len, tan: this.tan }
    this.d = `M${f(start.x)} ${f(start.y)}`
    this.samples = [{ x: start.x, y: start.y, l: 0 }]
    this.len = 0
    draw()
    this.pending.push({ d: this.d, samples: this.samples, length: this.len, at: main.len })
    this.d = main.d
    this.samples = main.samples
    this.len = main.len
    this.tan = main.tan
    this.cur = start
  }
  end() {
    if (/[LCA]/.test(this.d)) {
      const parent = this.segments.length
      this.segments.push({ d: this.d, samples: this.samples, length: this.len })
      for (const b of this.pending) this.segments.push({ d: b.d, samples: b.samples, length: b.length, branch: { parent, at: b.at } })
    }
    this.pending = []
    this.d = ''
    this.samples = []
    this.len = 0
    this.cur = null
  }
}

/** A smooth S-curve from the pen to `b`, leaving along the current direction and arriving along `endTan`. */
function curveTo(pen: Pen, b: P, endTan: P = DOWN) {
  const a = pen.cur
  if (!a) return pen.move(b)
  const dist = Math.hypot(b.x - a.x, b.y - a.y)
  if (dist < 1) return
  const k = Math.max(40, Math.abs(b.y - a.y) * 0.5, dist * 0.22)
  // Long vertical runs can take a long lead-in; sideways ones are capped so they don't swing wide.
  const k1 = pen.tan.y > 0.9 ? k : Math.min(k, 150)
  const k2 = endTan.y > 0.9 ? k : Math.min(k, 150)
  // A cubic stays inside its control points, so keeping them on the page keeps the curve on it.
  const cx = (x: number) => Math.min(pen.maxX, Math.max(pen.minX, x))
  pen.cubic({ x: cx(a.x + pen.tan.x * k1), y: a.y + pen.tan.y * k1 }, { x: cx(b.x - endTan.x * k2), y: b.y - endTan.y * k2 }, b)
}

/** Where the thread first touches an anchor. */
function entryPoint(a: Anchor, root: HTMLElement): P {
  if (a.kind === 'arch') {
    const offset = archOffset(root)
    return { x: a.x + a.w / 2, y: a.y - offset }
  }
  if (a.kind === 'pour') {
    const section = a.el.closest('section') as HTMLElement | null
    const top = section ? offsetWithin(section, root).y : a.y - 120
    return { x: a.x + a.w * Number(a.el.dataset.pourX ?? 0.5), y: top + 56 }
  }
  return { x: a.x + a.w / 2, y: a.y + a.h / 2 }
}

const isCompact = (root: HTMLElement) => root.clientWidth < 1024
const archOffset = (root: HTMLElement) => (isCompact(root) ? 14 : 20)

function themeStops(root: HTMLElement, height: number): ThreadStop[] {
  const zones = Array.from(root.querySelectorAll<HTMLElement>('[data-theme]'))
    .filter((el) => el.offsetParent !== null)
    .map((el) => {
      const { y } = offsetWithin(el, root)
      return { top: y, bottom: y + el.offsetHeight, color: THREAD_COLORS[el.dataset.theme ?? ''] ?? THREAD_COLORS.light }
    })
  const edges = Array.from(new Set([0, height, ...zones.flatMap((z) => [z.top, z.bottom])]))
    .filter((y) => y >= 0 && y <= height)
    .sort((a, b) => a - b)

  const stops: ThreadStop[] = []
  for (let i = 0; i < edges.length - 1; i++) {
    const a = edges[i]
    const b = edges[i + 1]
    if (b - a < 0.5) continue
    const mid = (a + b) / 2
    // Zones are in document order, so the last match is the innermost.
    let color = THREAD_COLORS.light
    for (const z of zones) if (mid >= z.top && mid < z.bottom) color = z.color
    const prev = stops[stops.length - 1]
    if (prev && prev.color === color) {
      prev.offset = b / height
      continue
    }
    stops.push({ offset: a / height, color }, { offset: b / height, color })
  }
  return stops
}

export function buildThread(root: HTMLElement): ThreadGeometry {
  const width = root.clientWidth
  const height = root.offsetHeight
  const compact = isCompact(root)

  const anchors: Anchor[] = Array.from(root.querySelectorAll<HTMLElement>('[data-thread]'))
    .filter((el) => el.offsetParent !== null)
    .map((el) => {
      const { x, y } = offsetWithin(el, root)
      return { kind: el.dataset.thread as ThreadKind, el, x, y, w: el.offsetWidth, h: el.offsetHeight }
    })

  const pen = new Pen()
  pen.minX = 3
  pen.maxX = width - 3
  const marks: ThreadMark[] = []
  const hides: ThreadRect[] = []
  const dot = (x: number, y: number, r = compact ? 1.7 : 2.1) => marks.push({ kind: 'dot', x, y, r })

  anchors.forEach((a, i) => {
    const p = entryPoint(a, root)
    const next = anchors[i + 1] ? entryPoint(anchors[i + 1], root) : null

    switch (a.kind) {
      case 'start': {
        pen.move(p)
        break
      }

      // A dot the thread passes through on its way into a section.
      case 'resume': {
        if (pen.cur) curveTo(pen, p)
        else pen.move(p)
        dot(p.x, p.y)
        break
      }

      case 'via': {
        curveTo(pen, p)
        break
      }

      // A loop around a single dot, the basic unit of a pulli kolam.
      case 'knot': {
        curveTo(pen, p)
        const r = compact ? 7 : 13
        const side = p.x > width / 2 ? -1 : 1
        const c = { x: p.x + side * r, y: p.y }
        // Leave heading down, round the far side, and come back to the same point.
        if (side > 0) {
          pen.arc(c, r, Math.PI, 0)
          pen.arc(c, r, 0, -Math.PI)
        } else {
          pen.arc(c, r, 0, Math.PI)
          pen.arc(c, r, Math.PI, 2 * Math.PI)
        }
        pen.tan = DOWN
        dot(c.x, c.y)
        break
      }

      // Batter ladled into the centre of the tava and spread outwards.
      case 'spiral': {
        curveTo(pen, p)
        const rMax = compact ? 30 : 46
        // Leave heading right (2.5 turns) or left (3 turns), towards wherever the thread goes next.
        const turns = next && next.x < p.x - rMax ? 3 : 2.5
        const steps = Math.ceil(turns * 56)
        const phi0 = Math.PI / 2
        for (let s = 1; s <= steps; s++) {
          const u = s / steps
          const phi = phi0 + u * turns * Math.PI * 2
          pen.line({ x: p.x + rMax * u * Math.cos(phi), y: p.y + rMax * u * Math.sin(phi) })
        }
        const phi = phi0 + turns * Math.PI * 2
        const spin = turns * Math.PI * 2
        pen.tan = unit(Math.cos(phi) - spin * Math.sin(phi), Math.sin(phi) + spin * Math.cos(phi)) ?? DOWN
        for (let s = 0; s < 12; s++) {
          const ang = (s / 12) * Math.PI * 2
          dot(p.x + (rMax + 11) * Math.cos(ang), p.y + (rMax + 11) * Math.sin(ang), compact ? 1.3 : 1.7)
        }
        break
      }

      // A temple arch traced around the story photograph, with kolam dots along it.
      case 'arch': {
        const o = archOffset(root)
        const R = a.w / 2 + o
        const cx = a.x + a.w / 2
        const cy = a.y + a.w / 2
        const apex = { x: cx, y: cy - R }
        const base = a.y + a.h
        const near = next && next.x < cx ? -1 : 1 // the side the thread leaves from; +1: right
        const far = -near
        const exitY = a.y + a.h * 0.55
        const centre = { x: cx, y: cy }
        const top = -Math.PI / 2
        const sideAngle = (s: number) => (s > 0 ? 0 : -Math.PI)
        // Come straight down onto the apex, through the bloom like a finial, and divide there:
        // a strand runs down the far side to the base while the thread takes the near side and
        // carries on. Both run downwards, so both draw at the pace of the scroll.
        curveTo(pen, apex)
        pen.branch(() => {
          pen.arc(centre, R, top, sideAngle(far))
          pen.line({ x: cx + far * R, y: base })
        })
        pen.arc(centre, R, top, sideAngle(near))
        pen.line({ x: cx + near * R, y: exitY })

        const ring = R + (compact ? 6 : 8)
        for (let deg = 180; deg <= 360; deg += 15) {
          const t = (deg * Math.PI) / 180
          dot(cx + ring * Math.cos(t), cy + ring * Math.sin(t), compact ? 1.3 : 1.6)
        }
        const step = compact ? 22 : 26
        for (let y = cy + step; y <= base; y += step) dot(cx + far * ring, y, compact ? 1.3 : 1.6)
        for (let y = cy + step; y <= exitY; y += step) dot(cx + near * ring, y, compact ? 1.3 : 1.6)
        marks.push({ kind: 'bloom', x: cx, y: apex.y - (compact ? 11 : 15), r: compact ? 6 : 8 })
        break
      }

      // The long coffee pour: straight down into the cup. The thread then goes on behind the
      // photograph, comes out of its nearer side and turns down the edge of the page.
      case 'pour': {
        curveTo(pen, p)
        const endY = a.y + a.h * Number(a.el.dataset.pourEnd ?? 0.22)
        const end = { x: p.x, y: endY }
        pen.line(end)
        dot(end.x, end.y, compact ? 2.2 : 2.8)
        if (!next) {
          pen.end()
          break
        }
        const dir = next.x < end.x ? -1 : 1
        // The photograph is an arch (rounded-t-full): a half circle of radius w/2 on a rectangle.
        const r = a.w / 2
        const depth = endY - a.y
        const half = depth < r ? Math.sqrt(Math.max(0, r * r - (r - depth) ** 2)) : r
        const out = { x: a.x + r + dir * half, y: endY }
        const from = end.x + dir * 3.5
        // Tall enough to hide the tip's glow as well as the line.
        hides.push({ x: Math.min(from, out.x), y: endY - 10, w: Math.abs(out.x - from), h: 20 })
        pen.line(out)
        const R = (next.x - out.x) * dir
        if (R >= 8 && R <= 120 && next.y - endY > R) pen.arc({ x: out.x, y: endY + R }, R, -Math.PI / 2, dir > 0 ? 0 : -Math.PI)
        break
      }

      case 'end': {
        curveTo(pen, p, unit(1, 0.35) ?? DOWN)
        marks.push({ kind: 'bloom', x: p.x, y: p.y, r: compact ? 7 : 9 })
        pen.end()
        break
      }
    }
  })
  pen.end()

  return { width, height, segments: pen.segments, marks, stops: themeStops(root, height), hides }
}
