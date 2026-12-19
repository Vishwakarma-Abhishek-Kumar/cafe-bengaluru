import type { ImgHTMLAttributes } from 'react'
import type { Photo } from '../../content/images'
import { DEFAULT_WIDTHS, imageCropSrcSet, imageCropUrl, imageSrcSet, imageUrl, type Ratio } from '../../lib/image'
import { cn } from '../../lib/cn'

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt' | 'sizes'> & {
  photo: Photo
  /** Required: how wide the image renders, so the browser picks the right file. */
  sizes: string
  /** Load immediately with high priority (only for the hero). */
  priority?: boolean
  widths?: readonly number[]
  /** Have the CDN crop the photo to this width : height before sending it. */
  crop?: Ratio
  /** Pass "" when a caption already describes the image. */
  alt?: string
}

/** Responsive, lazy-loaded photo. Fills its container with object-fit: cover. */
export function Img({ photo, sizes, priority = false, widths = DEFAULT_WIDTHS, crop, alt, className, style, ...rest }: ImgProps) {
  const [w, h] = crop ?? photo.ratio
  return (
    <img
      src={crop ? imageCropUrl(photo, 960, crop) : imageUrl(photo.id, 1280)}
      srcSet={crop ? imageCropSrcSet(photo, crop, widths) : imageSrcSet(photo.id, widths)}
      sizes={sizes}
      alt={alt ?? photo.alt}
      width={w * 400}
      height={h * 400}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      className={cn('block h-full w-full object-cover', className)}
      style={{ objectPosition: photo.position, ...style }}
      {...rest}
    />
  )
}
