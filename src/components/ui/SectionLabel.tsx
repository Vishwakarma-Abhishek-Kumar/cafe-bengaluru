import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { KolamDot } from '../art/Kolam'

const tones = {
  /** On ivory and paper backgrounds. */
  light: 'text-brass-deep',
  /** On forest and emerald backgrounds. */
  dark: 'text-brass-light',
  /** On saffron (the Why Us section). */
  saffron: 'text-deep',
} as const

export function SectionLabel({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode
  tone?: keyof typeof tones
  className?: string
}) {
  return (
    <p className={cn('eyebrow flex items-center gap-3', tones[tone], className)}>
      <KolamDot />
      {children}
    </p>
  )
}
