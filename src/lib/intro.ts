/**
 * The kolam intro is driven by an inline script in index.html (so it can start
 * before React loads). These helpers let components wait for it.
 */

export function introPending(): boolean {
  if (typeof document === 'undefined') return false
  const c = document.documentElement.classList
  return c.contains('intro') && !c.contains('intro-done')
}

/** Runs `cb` once the intro has finished (or straight away if it isn't playing). Returns a cancel function. */
export function whenIntroDone(cb: () => void): () => void {
  if (!introPending()) {
    cb()
    return () => {}
  }
  const handler = () => cb()
  window.addEventListener('cb:intro-done', handler, { once: true })
  return () => window.removeEventListener('cb:intro-done', handler)
}
