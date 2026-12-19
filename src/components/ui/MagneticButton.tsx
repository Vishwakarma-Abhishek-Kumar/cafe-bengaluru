import { useRef, type PointerEvent, type ReactNode } from 'react'
import { m, useMotionValue, useSpring } from 'motion/react'
import { cn } from '../../lib/cn'
import { externalProps, onAnchorClick } from './Anchor'

type Variant = 'brass' | 'forest' | 'outline-light' | 'outline-dark'

const variants: Record<Variant, string> = {
  brass: 'bg-brass text-deep hover:bg-brass-light',
  forest: 'bg-forest text-ivory hover:bg-deep',
  'outline-light': 'border border-ivory/40 text-ivory hover:border-brass-light hover:text-brass-light',
  'outline-dark': 'border border-forest/35 text-forest hover:border-forest hover:bg-forest hover:text-ivory',
}

type MagneticButtonProps = {
  href: string
  children: string
  variant?: Variant
  icon?: ReactNode
  size?: 'md' | 'sm'
  className?: string
  onNavigate?: () => void
  ariaLabel?: string
}

/** A pill link that leans toward the pointer and rolls its label on hover. */
export function MagneticButton({
  href,
  children,
  variant = 'brass',
  icon,
  size = 'md',
  className,
  onNavigate,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 })

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onClick={(e) => {
        onNavigate?.()
        onAnchorClick(e, href)
      }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      data-cursor="hover"
      {...externalProps(href)}
      className={cn(
        'group relative inline-flex shrink-0 items-center justify-center gap-3 rounded-full font-medium uppercase transition-[background-color,border-color,color] duration-500',
        size === 'md' ? 'px-7 py-4 text-[0.78rem] tracking-[0.2em]' : 'px-5 py-2.5 text-[0.7rem] tracking-[0.18em]',
        variants[variant],
        className,
      )}
    >
      <span className="roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon ? (
        <span className="transition-transform duration-500 ease-expo group-hover:translate-x-1" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </m.a>
  )
}
