import { useEffect, useRef, useState } from 'react'
import { m, useMotionValue, useSpring } from 'motion/react'
import { useFinePointer, useReducedMotionPref } from '../../hooks/useMediaQuery'

/**
 * A saffron ring that trails the pointer on desktop. It swells over links and
 * shows a label over elements marked data-cursor="View" (or any other word).
 * The system cursor stays visible, so nothing is lost if this is not loaded.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotionPref()
  const enabled = fine && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 38, mass: 0.45 })
  const sy = useSpring(y, { stiffness: 450, damping: 38, mass: 0.45 })

  const [state, setState] = useState<{ visible: boolean; hover: boolean; label: string | null }>({
    visible: false,
    hover: false,
    label: null,
  })
  const last = useRef(state)

  useEffect(() => {
    if (!enabled) return
    const commit = (next: typeof state) => {
      const prev = last.current
      if (prev.visible !== next.visible || prev.hover !== next.hover || prev.label !== next.label) {
        last.current = next
        setState(next)
      }
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target instanceof Element ? e.target.closest('[data-cursor], a, button') : null
      const value = target?.getAttribute('data-cursor') ?? null
      commit({ visible: true, hover: Boolean(target), label: value && value !== 'hover' ? value : null })
    }
    const onLeave = () => commit({ ...last.current, visible: false })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const size = state.label ? 84 : state.hover ? 52 : 26
  return (
    <m.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x: sx, y: sy }}>
      <m.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brass"
        initial={false}
        animate={{
          width: size,
          height: size,
          opacity: state.visible ? 1 : 0,
          backgroundColor: state.label ? 'rgba(234, 168, 30, 0.95)' : 'rgba(234, 168, 30, 0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      >
        {state.label ? (
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-deep">{state.label}</span>
        ) : null}
      </m.div>
    </m.div>
  )
}
