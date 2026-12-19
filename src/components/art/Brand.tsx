import { site } from '../../config/site'
import { cn } from '../../lib/cn'

/**
 * The restaurant's logo: the mascot in the green circle above the saffron
 * banner. The artwork carries a cream sticker outline, so it reads on the
 * green hero as well as on cream. Pass alt="" where a link already names it.
 */
export function Logo({ className, alt = site.name }: { className?: string; alt?: string }) {
  return (
    <img
      src={site.logo.src}
      width={site.logo.width}
      height={site.logo.height}
      alt={alt}
      decoding="async"
      draggable={false}
      className={cn('h-14 w-auto shrink-0 select-none', className)}
    />
  )
}

/** Lucide no longer ships brand marks, so this is drawn in the same 24px line style. */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn('h-4 w-4', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  )
}
