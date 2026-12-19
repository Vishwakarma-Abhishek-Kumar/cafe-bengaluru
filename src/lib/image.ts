import type { Photo } from '../content/images'

const BASE = 'https://images.unsplash.com/photo-'

export const DEFAULT_WIDTHS = [480, 720, 960, 1280, 1600, 2000] as const

export type Ratio = readonly [number, number]

/** A single CDN URL. `auto=format` serves AVIF or WebP when the browser supports it. */
export function imageUrl(id: string, width: number, quality = 72, extra = ''): string {
  return `${BASE}${id}?auto=format&fit=max&w=${width}&q=${quality}${extra}`
}

export function imageSrcSet(id: string, widths: readonly number[] = DEFAULT_WIDTHS, quality = 72): string {
  return widths.map((w) => `${imageUrl(id, w, quality)} ${w}w`).join(', ')
}

/** "58% 40%" → [0.58, 0.4], the focal point used when the CDN crops. */
function focalPoint(position?: string): [number, number] {
  const [x = '50%', y = '50%'] = (position ?? '').split(/\s+/).filter(Boolean)
  const pct = (v: string) => (v.endsWith('%') ? Math.min(1, Math.max(0, parseFloat(v) / 100)) : 0.5)
  return [pct(x), pct(y)]
}

/**
 * The photo cropped by the CDN to a different shape (for example a landscape
 * photo shown in a portrait arch), so the browser downloads only the pixels it shows.
 */
export function imageCropUrl(photo: Photo, width: number, ratio: Ratio, quality = 72): string {
  const height = Math.round((width * ratio[1]) / ratio[0])
  const [fx, fy] = focalPoint(photo.position)
  return `${BASE}${photo.id}?auto=format&fit=crop&crop=focalpoint&fp-x=${fx}&fp-y=${fy}&w=${width}&h=${height}&q=${quality}`
}

export function imageCropSrcSet(photo: Photo, ratio: Ratio, widths: readonly number[] = DEFAULT_WIDTHS): string {
  return widths.map((w) => `${imageCropUrl(photo, w, ratio)} ${w}w`).join(', ')
}

/** A fixed-size crop, used for Open Graph and social previews. */
export function imageCrop(photo: Photo, width: number, height: number): string {
  return `${BASE}${photo.id}?auto=format&fit=crop&crop=entropy&w=${width}&h=${height}&q=75`
}
