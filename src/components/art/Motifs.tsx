import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { EASE_SILK } from '../../lib/cn'

/**
 * Line icons drawn from South Indian objects: a kolam, a dosa tava, a davara
 * and tumbler, and a lamp. Each strokes itself in when it enters the viewport.
 */

const draw = {
  hidden: { pathLength: 0 },
  shown: (i: number) => ({ pathLength: 1, transition: { duration: 1.4, ease: EASE_SILK, delay: 0.15 + i * 0.12 } }),
}

function MotifSvg({ children, label }: { children: ReactNode; label: string }) {
  return (
    <m.svg
      role="img"
      aria-label={label}
      viewBox="0 0 48 48"
      className="h-14 w-14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </m.svg>
  )
}

export function KolamMotif() {
  return (
    <MotifSvg label="Kolam motif">
      <m.path variants={draw} custom={0} d="M24 5 C33 5 43 15 43 24 C43 33 33 43 24 43 C15 43 5 33 5 24 C5 15 15 5 24 5 Z" />
      <m.path variants={draw} custom={1} d="M24 11 C31 17 31 31 24 37 C17 31 17 17 24 11 Z" />
      <m.path variants={draw} custom={2} d="M11 24 C17 17 31 17 37 24 C31 31 17 31 11 24 Z" />
      <g fill="currentColor" stroke="none">
        <circle cx="24" cy="24" r="1.4" />
        <circle cx="24" cy="5" r="1.2" />
        <circle cx="43" cy="24" r="1.2" />
        <circle cx="24" cy="43" r="1.2" />
        <circle cx="5" cy="24" r="1.2" />
      </g>
    </MotifSvg>
  )
}

export function TavaMotif() {
  return (
    <MotifSvg label="Dosa on a tava">
      <m.path variants={draw} custom={0} d="M7 32 C7 35 15 38 24 38 C33 38 41 35 41 32 C41 29 33 26 24 26 C15 26 7 29 7 32 Z" />
      <m.path variants={draw} custom={1} d="M41 32 H47" />
      <m.path variants={draw} custom={2} d="M13 31 C18 27.5 30 27.5 35 31" />
      <m.path variants={draw} custom={3} d="M18 21 C16 18 20 16 18 12 M24 19 C22 16 26 14 24 10 M30 21 C28 18 32 16 30 12" />
    </MotifSvg>
  )
}

export function DavaraMotif() {
  return (
    <MotifSvg label="Davara and tumbler">
      <m.path variants={draw} custom={0} d="M17 7 H31 L29 31 H19 Z" />
      <m.path variants={draw} custom={1} d="M16 7 H32 M18 12 H30" />
      <m.path variants={draw} custom={2} d="M6 29 H42 C42 37 35 41 24 41 C13 41 6 37 6 29 Z" />
      <m.path variants={draw} custom={3} d="M5 29 H43" />
    </MotifSvg>
  )
}

export function LampMotif() {
  return (
    <MotifSvg label="Traditional lamp">
      <m.path variants={draw} custom={0} d="M24 9 C28.5 14 28.5 20 24 23 C19.5 20 19.5 14 24 9 Z" />
      <m.path variants={draw} custom={1} d="M24 16 C25.5 18 25.5 20 24 21" />
      <m.path variants={draw} custom={2} d="M7 27 C11 35 37 35 41 27 Z M41 27 L46 24" />
      <m.path variants={draw} custom={3} d="M24 33 V38 M17 41 H31 M24 3 V5 M15 7 L16.5 8.5 M33 7 L31.5 8.5" />
    </MotifSvg>
  )
}
