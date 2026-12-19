import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Photo } from '../../content/images'
import { imageSrcSet, imageUrl } from '../../lib/image'
import { EASE_EXPO } from '../../lib/cn'
import { lockScroll } from '../../lib/scroll'

type LightboxProps = {
  photos: readonly Photo[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

/** Full-screen viewer: arrow keys, swipe, Escape to close, focus returned on close. */
export function Lightbox({ photos, index, onClose, onChange }: LightboxProps) {
  const open = index !== null
  const [direction, setDirection] = useState(1)
  const closeRef = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<number | null>(null)

  const go = (step: number) => {
    if (index === null) return
    setDirection(step)
    onChange((index + step + photos.length) % photos.length)
  }

  // Lock scrolling and move focus in once per opening; give focus back on close.
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    lockScroll(true)
    closeRef.current?.focus()
    return () => {
      lockScroll(false)
      previouslyFocused?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const focusables = document.querySelectorAll<HTMLElement>('[data-lightbox] button')
        const first = focusables[0]
        const lastEl = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          lastEl?.focus()
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index])

  const photo = index !== null ? photos[index] : null

  return (
    <AnimatePresence>
      {open && photo ? (
        <m.div
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-[80] flex flex-col bg-deep/96 text-ivory backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_EXPO }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <div className="shell flex items-center justify-between py-5">
            <p className="eyebrow text-brass-light" aria-live="polite">
              {String(index! + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:border-brass-light hover:text-brass-light"
              aria-label="Close image viewer"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
            onPointerDown={(e) => {
              swipeStart.current = e.clientX
            }}
            onPointerUp={(e) => {
              if (swipeStart.current === null) return
              const dx = e.clientX - swipeStart.current
              swipeStart.current = null
              if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1)
            }}
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <m.figure
                key={photo.id}
                custom={direction}
                className="flex max-h-full flex-col items-center"
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.55, ease: EASE_EXPO }}
              >
                <img
                  src={imageUrl(photo.id, 1600)}
                  srcSet={imageSrcSet(photo.id, [960, 1280, 1600, 2000, 2400])}
                  sizes="(min-width: 1024px) 80vw, 94vw"
                  alt={photo.alt}
                  draggable={false}
                  className="max-h-[72vh] w-auto max-w-full select-none object-contain shadow-2xl"
                />
                <figcaption className="mt-5 max-w-xl text-center font-serif text-lg italic text-ivory/80">{photo.alt}</figcaption>
              </m.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-brass-light hover:text-brass-light sm:flex lg:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-brass-light hover:text-brass-light sm:flex lg:right-8"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <p className="pb-6 text-center text-xs tracking-[0.2em] text-ivory/60 uppercase sm:hidden">Swipe to browse</p>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
