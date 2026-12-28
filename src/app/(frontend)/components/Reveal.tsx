'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Fades its children up as they come into view.
 *
 * The hiding class is added on mount rather than rendered with the markup, so
 * the content is plain and visible in the server HTML. If the JavaScript never
 * arrives, or the observer throws, the page reads normally instead of being a
 * column of invisible sections waiting for a class that is not coming.
 *
 * Elements already on screen at mount are revealed immediately rather than
 * animated, so the fold does not flash.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [armed, setArmed] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    // Already in view on load: skip the animation entirely.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.9) {
      setArmed(true)
      setShown(true)
      return
    }

    setArmed(true)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={[armed ? 'reveal' : '', shown ? 'is-in' : '', className]
        .filter(Boolean)
        .join(' ')}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
