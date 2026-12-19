import type Lenis from 'lenis'
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger'
import type { gsap as GsapType } from 'gsap'

/**
 * Smooth scrolling (Lenis) and scroll storytelling (GSAP ScrollTrigger) are
 * both loaded lazily so they never block the first paint.
 */

let lenis: Lenis | null = null
let scrollTrigger: typeof ScrollTriggerType | null = null

export const NAV_OFFSET = 72

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export async function startSmoothScroll(): Promise<() => void> {
  if (prefersReducedMotion()) return () => {}
  const { default: LenisCtor } = await import('lenis')
  const instance = new LenisCtor({ autoRaf: true, lerp: 0.095, wheelMultiplier: 0.95 })
  lenis = instance
  if (scrollTrigger) instance.on('scroll', scrollTrigger.update)
  return () => {
    instance.destroy()
    if (lenis === instance) lenis = null
  }
}

let gsapPromise: Promise<{ gsap: typeof GsapType; ScrollTrigger: typeof ScrollTriggerType }> | null = null

export function loadGsap() {
  gsapPromise ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger)
    scrollTrigger = st.ScrollTrigger
    lenis?.on('scroll', st.ScrollTrigger.update)
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger }
  })
  return gsapPromise
}

export function scrollToSection(id: string) {
  const target = id === 'home' ? null : document.getElementById(id)
  if (id !== 'home' && !target) return
  if (lenis) {
    lenis.scrollTo(target ?? 0, { offset: target ? -NAV_OFFSET + 1 : 0, duration: 1.5 })
  } else if (target) {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  const hash = id === 'home' ? window.location.pathname : `#${id}`
  window.history.replaceState(null, '', hash)
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
