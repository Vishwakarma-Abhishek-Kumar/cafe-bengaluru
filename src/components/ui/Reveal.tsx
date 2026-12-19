import { useRef, type ReactNode } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import type { Photo } from '../../content/images'
import { cn, EASE_EXPO } from '../../lib/cn'
import { useReducedMotionPref } from '../../hooks/useMediaQuery'
import { Img } from './Img'

const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const

/** Fades and lifts its children into place when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, ease: EASE_EXPO, delay }}
    >
      {children}
    </m.div>
  )
}

type HeadingTag = 'h1' | 'h2' | 'h3' | 'p'

/** A heading whose lines slide up one after another, as if set in metal type. */
export function RevealLines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  id,
}: {
  lines: ReactNode[]
  as?: HeadingTag
  className?: string
  delay?: number
  id?: string
}) {
  // The visibility check sits on each line's mask, not on the moving text: text
  // parked below an overflow:hidden mask is clipped, so it would never count as "in view".
  return (
    <Tag className={className} id={id}>
      {lines.map((line, i) => (
        <m.span
          key={i}
          className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"
          initial="hidden"
          whileInView="shown"
          viewport={VIEWPORT}
        >
          <m.span
            className="block"
            variants={{
              hidden: { y: '112%' },
              shown: { y: '0%', transition: { duration: 1.15, ease: EASE_EXPO, delay: delay + i * 0.09 } },
            }}
          >
            {line}
          </m.span>
        </m.span>
      ))}
    </Tag>
  )
}

/** A photo that unveils itself on entry and drifts gently against the scroll. */
export function ParallaxImage({
  photo,
  sizes,
  className,
  imgClassName,
  strength = 9,
  alt,
}: {
  photo: Photo
  sizes: string
  className?: string
  imgClassName?: string
  strength?: number
  alt?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionPref()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : [`-${strength}%`, `${strength}%`])

  return (
    <m.div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      initial={{ clipPath: 'inset(14% 6% 14% 6%)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.5, ease: EASE_EXPO }}
    >
      <m.div className="absolute inset-x-0" style={{ y, top: `-${strength + 1}%`, bottom: `-${strength + 1}%` }}>
        <Img photo={photo} sizes={sizes} alt={alt} className={imgClassName} />
      </m.div>
    </m.div>
  )
}
