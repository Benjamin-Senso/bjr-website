import './styles.css'
import { Hero } from './components/Hero'
import { Socials } from './components/Socials'
import { SectionPanel } from './components/SectionPanel'
import { PageShell } from './components/PageShell'
import { WorkPreview } from './components/WorkPreview'
import { Subscribe } from './components/Subscribe'
import { Reveal } from './components/Reveal'
import { RichLine } from './components/RichLine'
import { JsonLd } from './components/JsonLd'
import { profilePageSchema } from './lib/schema'
import { getGlobal, getWorkItems } from './lib/content'
import { buildMetadata } from './lib/metadata'

// Rendered per request so the build never needs a database; the reads
// themselves are cached and dropped by Payload's afterChange hooks.
export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const home = await getGlobal('home')
  return buildMetadata(home, 'Benjamin Rutter', '/')
}

export default async function HomePage() {
  const [home, settings, workItems] = await Promise.all([
    getGlobal('home'),
    getGlobal('site-settings'),
    getWorkItems(),
  ])

  const links = home.links ?? []
  // Two is enough to prove there is work behind the claim without turning the
  // home page into a second /work.
  const previewItems = workItems.slice(0, 2)

  return (
    <PageShell width="home">
      <JsonLd data={profilePageSchema(settings)} />

      <Hero
        name={settings.name}
        bio={home.bio}
        profileImage={settings.profileImage}
        workItems={workItems}
      />

      {/* The hero's own sequence runs to step 2, so the rest of the fold
          continues the same count rather than starting a second one. */}
      {home.statement ? (
        <RichLine
          text={home.statement}
          items={workItems}
          className="text-foreground/90 rise mt-5 max-w-prose text-center text-[1.0625rem] leading-[1.8] text-balance"
          style={{ '--step': 3 } as React.CSSProperties}
        />
      ) : null}

      <div className="rise" style={{ '--step': 4 } as React.CSSProperties}>
        <Socials socials={settings.socials} />
      </div>

      <div
        className="rise flex w-full justify-center"
        style={{ '--step': 5 } as React.CSSProperties}
      >
        <Subscribe placement="home" variant="inline" />
      </div>

      <Reveal className="w-full">
        <WorkPreview items={previewItems} />
      </Reveal>

      {links.length ? (
        <section className="mt-10 grid w-full grid-cols-1 gap-4">
          {links.map((link, i) => (
            <Reveal key={link.id ?? link.url} delay={i * 70}>
              <SectionPanel link={link} />
            </Reveal>
          ))}
        </section>
      ) : null}
    </PageShell>
  )
}
