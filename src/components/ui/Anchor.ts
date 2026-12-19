import type { MouseEvent } from 'react'
import { scrollToSection } from '../../lib/scroll'

export function isInPage(href: string): boolean {
  return href.startsWith('#')
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href)
}

/** Smooth-scrolls in-page links instead of jumping. */
export function onAnchorClick(event: MouseEvent<HTMLAnchorElement>, href: string, after?: () => void) {
  if (!isInPage(href) || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  after?.()
  scrollToSection(href.slice(1) || 'home')
}

/** target/rel for links that leave the site. */
export function externalProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
