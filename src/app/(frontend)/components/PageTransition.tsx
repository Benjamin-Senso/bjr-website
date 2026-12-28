'use client'

import { usePathname } from 'next/navigation'

/**
 * Fades page content in on navigation.
 *
 * Keyed on the pathname, so React discards the previous subtree and mounts a
 * fresh one on every route change, which restarts the CSS animation. No state,
 * no effect, no timers.
 *
 * Deliberately opacity only, and quick. The home page runs its own staggered
 * entrance underneath this; a transform here would fight that stagger and make
 * the fold feel like it arrives twice. Pages are server-rendered either way, so
 * this is a dissolve over content that is already there rather than a loading
 * state standing in for content that is not.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  )
}
