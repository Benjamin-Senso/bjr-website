import Image from 'next/image'
import Link from 'next/link'
import type { SiteSetting, WorkItem } from '@/payload-types'
import { resolveMedia } from '../lib/media'

/**
 * The portrait, ringed by the ventures orbiting it.
 *
 * The reference site orbits its social icons, but the socials here are already
 * pills under the paragraph, so orbiting them twice would be decoration rather
 * than information. The ventures are the stronger claim anyway: the ring says
 * what he is behind before a word is read.
 *
 * Positions are trigonometry rather than CSS rotation. Placing a chip by
 * rotating a slot means every chip then has to un-rotate itself to stay
 * upright, and with the ring also spinning that is two corrections stacked on
 * one transform. Percentages of a square container need neither, and they
 * scale with the container for free.
 *
 * The ring spins and each chip counter-spins at the same period, so the chips
 * travel but never tilt. Both stop under prefers-reduced-motion.
 */

// How far out the chips sit, as a fraction of the container's width. The ring
// behind them is drawn at twice this, so they land on the line.
const RADIUS = 0.405

function position(index: number, total: number) {
  // Start at the top and run clockwise.
  const angle = (-90 + (360 / total) * index) * (Math.PI / 180)
  return {
    left: `${50 + RADIUS * 100 * Math.cos(angle)}%`,
    top: `${50 + RADIUS * 100 * Math.sin(angle)}%`,
  }
}

export function Orbit({
  name,
  profileImage,
  items,
}: {
  name: string
  profileImage: SiteSetting['profileImage']
  items: WorkItem[]
}) {
  const avatar = resolveMedia(profileImage)
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')

  // A venture with no logo yet rides the ring as its initial rather than being
  // dropped, so the ring never thins out because someone has not uploaded an
  // image. Six is the most it holds before the chips touch.
  const orbiting = items.filter((item) => item.slug).slice(0, 6)

  return (
    <div className="orbit-stage relative">
      <div className="orbit-ring" aria-hidden="true" />

      <div className="orbit-avatar">
        {avatar ? (
          <Image
            src={avatar.url}
            alt={avatar.alt || name}
            fill
            sizes="(min-width: 640px) 168px, 140px"
            className="object-cover"
            priority
          />
        ) : (
          <span className="text-muted flex h-full w-full items-center justify-center text-3xl font-medium">
            {initials}
          </span>
        )}
      </div>

      {orbiting.length ? (
        <div className="orbit-track">
          {orbiting.map((item, i) => {
            const logo = resolveMedia(item.coverImage)
            return (
              <Link
                key={item.id}
                href={`/work/${item.slug}`}
                title={item.name}
                className="orbit-chip"
                style={position(i, orbiting.length)}
              >
                <span className="orbit-chip-face">
                  {logo ? (
                    <Image
                      src={logo.url}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="rounded-[inherit] object-cover"
                    />
                  ) : (
                    <span className="font-display text-muted flex h-full w-full items-center justify-center text-lg">
                      {item.name.charAt(0)}
                    </span>
                  )}
                </span>
              </Link>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
