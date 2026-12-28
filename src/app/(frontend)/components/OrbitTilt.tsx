'use client'

import { useEffect, useRef } from 'react'

/**
 * Tilts the orbit toward the pointer.
 *
 * The ring already turns on its own; this gives it somewhere to turn relative
 * to, so the portrait reads as an object in space rather than a flat disc with
 * a spinning overlay.
 *
 * Writes the angles to CSS custom properties and lets the compositor apply
 * them, rather than setting style.transform on every move: the element's own
 * rule owns the transform, so the spin and the tilt never overwrite each other.
 * Moves are coalesced into one rAF frame because pointermove fires far more
 * often than the screen refreshes.
 *
 * Listens on the window rather than the stage. Tracking only while the cursor
 * is over a 300px circle means the tilt snaps to centre the moment the pointer
 * leaves it, which reads as a glitch; following the pointer across the whole
 * fold is what makes it feel attached.
 */

// Degrees at the furthest edge. Past about 10 the portrait starts to look like
// it is falling over rather than leaning.
const MAX_TILT = 7

export function OrbitTilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // A coarse pointer has no hover position to follow, and the reduced-motion
    // rules in the stylesheet cannot cancel a transform written from script.
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let frame = 0
    let pending: { x: number; y: number } | null = null

    const apply = () => {
      frame = 0
      if (!pending) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      // Normalised to roughly -1..1 across half the viewport from the centre.
      const dx = Math.max(-1, Math.min(1, (pending.x - cx) / (window.innerWidth / 2)))
      const dy = Math.max(-1, Math.min(1, (pending.y - cy) / (window.innerHeight / 2)))
      // Y movement tilts around X, and the sign flips: pointer below centre
      // should push the top of the disc away, not pull it forward.
      el.style.setProperty('--tilt-x', `${(-dy * MAX_TILT).toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${(dx * MAX_TILT).toFixed(2)}deg`)
    }

    const onMove = (event: PointerEvent) => {
      pending = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      pending = null
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      el.style.setProperty('--tilt-x', '0deg')
      el.style.setProperty('--tilt-y', '0deg')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="orbit-tilt">
      {children}
    </div>
  )
}
