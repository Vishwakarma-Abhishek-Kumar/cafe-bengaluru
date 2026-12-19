import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { nav, site } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollState } from '../../hooks/useScrollState'
import { cn, EASE_EXPO } from '../../lib/cn'
import { lockScroll, scrollToSection } from '../../lib/scroll'
import { KolamField } from '../art/Kolam'
import { Logo } from '../art/Brand'
import { externalProps, onAnchorClick } from '../ui/Anchor'
import { MagneticButton } from '../ui/MagneticButton'

const sectionIds = nav.map((n) => n.id)

export function Navbar() {
  const { scrolled, hidden } = useScrollState()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeMenu = useCallback(() => {
    setOpen(false)
    toggleRef.current?.focus()
  }, [])

  const solid = scrolled && !open

  return (
    <>
      <m.header
        initial={false}
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.7, ease: EASE_EXPO }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,color,padding,box-shadow] duration-500',
          solid
            ? 'bg-ivory/90 py-3 text-forest shadow-[0_1px_0_rgb(234_168_30/0.45)] backdrop-blur-md'
            : 'py-5 text-ivory lg:py-7',
        )}
      >
        <nav aria-label="Primary" className="shell flex items-center justify-between gap-6">
          <a href="#home" onClick={(e) => onAnchorClick(e, '#home')} aria-label={`${site.name}, back to top`} className="hero-fade">
            <Logo alt="" className={cn('transition-[height] duration-500', solid ? 'h-12' : 'h-14 lg:h-[4.5rem]')} />
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {nav.map((item, i) => {
              const isActive = active === item.id
              return (
                <li key={item.id} className="hero-fade" style={{ '--d': `${150 + i * 60}ms` } as CSSProperties}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => onAnchorClick(e, `#${item.id}`)}
                    aria-current={isActive ? 'location' : undefined}
                    className="group relative flex flex-col items-center py-2 text-[0.74rem] font-medium uppercase tracking-[0.16em]"
                  >
                    <span className="roll">
                      <span>{item.label}</span>
                      <span aria-hidden="true" className={solid ? 'text-brass-deep' : 'text-brass-light'}>
                        {item.label}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -bottom-1 h-1 w-1 rotate-45 transition-all duration-500',
                        solid ? 'bg-brass-deep' : 'bg-brass-light',
                        isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.links.reserve}
              {...externalProps(site.links.reserve)}
              className={cn(
                'group hidden rounded-full border px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] transition-colors duration-500 xl:inline-flex',
                solid ? 'border-forest/30 hover:bg-forest hover:text-ivory' : 'border-ivory/35 hover:border-brass-light hover:text-brass-light',
              )}
            >
              <span className="roll">
                <span>Reserve a Table</span>
                <span aria-hidden="true">Reserve a Table</span>
              </span>
            </a>
            <MagneticButton
              href={site.links.order}
              variant={solid ? 'forest' : 'brass'}
              size="sm"
              icon={<ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />}
            >
              Order Online
            </MagneticButton>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-current/30 lg:hidden"
          >
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-3/5 self-end bg-current" />
            </span>
          </button>
        </nav>
      </m.header>

      <MobileMenu open={open} active={active} onClose={closeMenu} />
    </>
  )
}

function MobileMenu({ open, active, onClose }: { open: boolean; active: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open, onClose])

  const go = (id: string) => {
    onClose()
    // Let the scroll lock release before travelling.
    window.setTimeout(() => scrollToSection(id), 60)
  }

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-forest text-ivory lg:hidden"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.8, ease: EASE_EXPO }}
        >
          <KolamField className="inset-0 text-brass/[0.07]" size={56} />
          <div className="shell relative flex items-center justify-between py-5">
            <Logo alt="" className="h-14" />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30"
            >
              <span className="relative block h-5 w-5" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="shell relative flex-1 pt-6">
            <ol className="flex flex-col">
              {nav.map((item, i) => (
                <m.li
                  key={item.id}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.25 + i * 0.06 }}
                  className="border-b border-ivory/10"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.id)
                    }}
                    aria-current={active === item.id ? 'location' : undefined}
                    className="flex items-baseline gap-5 py-4"
                  >
                    <span className="eyebrow w-6 text-brass-light">{String(i + 1).padStart(2, '0')}</span>
                    <span className={cn('font-serif text-[2.6rem] leading-none', active === item.id && 'italic text-brass-light')}>
                      {item.label}
                    </span>
                  </a>
                </m.li>
              ))}
            </ol>
          </nav>

          <m.div
            className="shell relative flex flex-col gap-6 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-3">
              <MagneticButton href={site.links.reserve} variant="brass" size="sm">
                Reserve a Table
              </MagneticButton>
              <MagneticButton href={site.links.order} variant="outline-light" size="sm" icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                Order Online
              </MagneticButton>
            </div>
            <p className="text-sm leading-relaxed text-ivory/90">
              {site.address.lines[0]}
              <br />
              {site.address.lines[1]}, {site.address.city}
            </p>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
