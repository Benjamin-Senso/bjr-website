import type { SiteSetting, WorkItem } from '@/payload-types'
import { Orbit } from './Orbit'
import { OrbitTilt } from './OrbitTilt'
import { RichLine } from './RichLine'

/**
 * The elements resolve in order down the page: ring, name, line. --step is
 * their place in that sequence; the .rise rule turns it into a delay.
 */
export function Hero({
  name,
  bio,
  profileImage,
  workItems = [],
}: {
  name: string
  bio: string
  profileImage: SiteSetting['profileImage']
  workItems?: WorkItem[]
}) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rise" style={{ '--step': 0 } as React.CSSProperties}>
        <OrbitTilt>
          <Orbit name={name} profileImage={profileImage} items={workItems} />
        </OrbitTilt>
      </div>

      <h1
        className="font-display rise mt-6 text-3xl font-normal sm:text-4xl"
        style={{ '--step': 1 } as React.CSSProperties}
      >
        {name}
      </h1>

      <RichLine
        text={bio}
        items={workItems}
        className="text-muted rise mt-2 max-w-prose leading-relaxed text-balance"
        style={{ '--step': 2 } as React.CSSProperties}
      />
    </header>
  )
}
