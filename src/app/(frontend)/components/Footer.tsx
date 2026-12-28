import Link from 'next/link'

export function Footer({ text, name }: { text?: string | null; name?: string | null }) {
  return (
    <>
      {/* The name set oversized and barely lit, so the page closes on who it
          belongs to. Decorative: the real name is the h1 at the top, and a
          screen reader hearing it twice learns nothing the second time. */}
      {name ? (
        <div
          aria-hidden="true"
          className="footer-wordmark font-display pointer-events-none relative z-0 -mb-2 w-full overflow-hidden text-center whitespace-nowrap"
        >
          {name}
        </div>
      ) : null}

      <footer className="site-footer text-muted relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-4 px-6 text-sm sm:flex-row sm:justify-between">
        <div className="flex items-center gap-4">
          <p>{text}</p>
          <Link href="/privacy" className="hover:text-foreground hover-tint">
            Privacy
          </Link>
        </div>

        <a
          href="https://sensostudio.co"
          target="_blank"
          rel="noreferrer noopener"
          className="liquid-glass hover:text-foreground hover-tint group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"
        >
          <span className="bg-accent h-1.5 w-1.5 rounded-full" aria-hidden="true" />
          Crafted by Senso
          <span
            aria-hidden="true"
            className="group-hover:text-accent hover-arrow hover-arrow-diagonal"
          >
            ↗
          </span>
        </a>
      </footer>
    </>
  )
}
