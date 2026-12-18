import Link from "next/link"
import { SiteHeader } from "@/components/SiteHeader"
import { DrawRule, Reveal, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives"
import { SiteFooter } from "@/components/SiteFooter"
import { ArrowRight } from "lucide-react"
import { HeroPair } from "@/components/HeroPair"
import { FacultyFaces } from "@/components/Faculty"
import { CUT, HEX } from "@/components/AFBuild"
import { LIFT, STAGGER, heroLift } from "@/lib/heroLift"
import { Button } from "@/components/ds/Button"
import { Card } from "@/components/ds/Card"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { Icon } from "@/components/ds/Icon"
import { TeamVisual, Timeline } from "@/components/ClientVisuals"
import { NameCarousel } from "@/components/ds/NameCarousel"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { FeaturedCard } from "@/components/ds/ShowcaseCard"
import "./home.css"
import {
  BUILD_HEADING,
  BUILD_LEAD,
  BUILDERS_LOGOS,
  BUILDERS_STRIP_EYEBROW,
  CLOSE_DOORS,
  HOME_HERO_LINE,
  HERO_DOORS,
  LEADERSHIP_LABEL,
  HERO_STATEMENT,
  HOME_WAYS_HEADING,
  HOME_WAYS_LEAD,
  ENABLEMENT_OFFER,
  CLIENT_OFFERS,
  CLIENTS_PAGE,
  CONSULTING_TIMELINE,
  HOME_WORK,
  HOME_WORK_HEADING,
  OFFERINGS,
  PURPOSE,
  QUOTE_CTA,
  WORK_CTA,
} from "@/lib/content"

/**
 * The landing page (storyline, Scott Murff, 2026-11-27). Each section answers the next question a
 * visitor has: what are you (the hero), are you any good (where our builders have shipped, then
 * three things we built), what can you build for me (the offerings), what is it like (how a
 * project works), why do you exist and what do I do now (the purpose over the three doors again).
 * BYU Marriott's mission, vision and values live on marriott.byu.edu, not here.
 * All copy comes from src/lib/content.ts.
 */

/* The hero (Scott Murff, 2026-11-26; redesign 2026-12-17): the studio line, BUILDER-CONSULTANTS
   over the Builder's hexagon and the Consultant's diamond (HeroPair), one plain line about who leads
   the teams, then three equal doors, one per audience. The bar's AI FOUNDRY builds on first paint and
   its hexagon and diamond lift out into the two shapes (HeroPair). Styles and clock: src/app/hero.css. */
const HERO_LIFT_SCRIPT = `(${heroLift.toString()})(${JSON.stringify(HEX)},${JSON.stringify(CUT)},${LIFT},${STAGGER})`

type Door = { who: string; label: string; href: string }

/** A row of doors: three under the hero, and three again in the closing band. */
function Doors({ label, doors, wide = false }: { label: string; doors: Door[]; wide?: boolean }) {
  return (
    <nav className={`af-doors${wide ? " af-doors--3" : ""}`} aria-label={label}>
      {doors.map((d, i) => (
        <a key={d.href} className="af-door" href={d.href} style={{ "--i": i } as React.CSSProperties}>
          <span className="af-door-who">{d.who}</span>
          <span className="af-door-act">{d.label}</span>
          <ArrowRight className="af-door-arrow" size={18} aria-hidden="true" />
        </a>
      ))}
    </nav>
  )
}

function Hero() {
  return (
    <section className="af-hero is-playing" data-ground="navy">
      <div className="af-hero-inner">
        <p className="af-hero-lead">{HERO_STATEMENT}</p>
        <HeroPair />
        <p className="af-hero-fac">{HOME_HERO_LINE}</p>
        <Doors label="Get involved" doors={HERO_DOORS} wide />
      </div>
      {/* the lift starts as this HTML is parsed, not when the bundle hydrates (src/lib/heroLift.ts) */}
      <script dangerouslySetInnerHTML={{ __html: HERO_LIFT_SCRIPT }} />
    </section>
  )
}

/** Foundry Leadership: a slim recessed band after the work, the three faculty and the way to the team. */
function Leadership() {
  return (
    <section className="af-lead-band" aria-label={LEADERSHIP_LABEL}>
      <div className="af-lead-band__inner">
        <div>
          <Eyebrow>{LEADERSHIP_LABEL}</Eyebrow>
          <p style={{ margin: "10px 0 0" }}>
            <Link href="/about#team" className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>
              Our team →
            </Link>
          </p>
        </div>
        <FacultyFaces />
      </div>
    </section>
  )
}

/** Three things we built, as the /work page's featured cards, then the way into the library. */
function Work() {
  return (
    <section style={{ padding: "72px 24px 64px", position: "relative" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
        <Reveal>
          <SectionHeader title={HOME_WORK_HEADING} />
        </Reveal>
        <div className="work-grid">
          {HOME_WORK.map((it) => (
            <FeaturedCard key={it.name} item={it} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="secondary" href={WORK_CTA.href}>
            {WORK_CTA.label}
          </Button>
        </div>
      </div>
    </section>
  )
}

/* id="quote": kept so old links to /#quote still land on the offerings. */
function Build() {
  return (
    <section id="quote" style={{ padding: "64px 24px", position: "relative" }}>
      <DrawRule bleed />
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "36px" }}>
        <Reveal>
          <SectionHeader title={BUILD_HEADING} lead={BUILD_LEAD} />
        </Reveal>
        {/* minmax(min(300px, 100%), …) rather than a bare minmax(300px, …):
            a hard 300px track cannot shrink, so on a 320px viewport the
            card sat 24px in and ran 4px past the right edge and the whole
            document scrolled sideways. */}
        <Stagger style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px", alignItems: "stretch" }}>
          {OFFERINGS.map((o) => (
            <StaggerItem key={o.name}>
              <Card title={o.name} blurb={o.blurb} points={o.points} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** Ways to work with us (Scott Murff, 2026-12-18): Foundry Consulting, Foundry Internships and AI
 *  enablement side by side, then the same 13-week engagement timeline as /clients, so the two pages
 *  never drift. Replaces the older four-phase "How a project works". */
function Ways() {
  const offers = [...CLIENT_OFFERS, ENABLEMENT_OFFER]
  return (
    <section style={{ padding: "64px 24px 80px", position: "relative" }}>
      <DrawRule bleed />
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
        <Reveal>
          <SectionHeader title={HOME_WAYS_HEADING} lead={HOME_WAYS_LEAD} />
        </Reveal>
        <Reveal>
          <div className="lane-cards af-cols3">
            {offers.map((o) => (
              <Link key={o.name} href={o.href} className="lane-card reg-card">
                <span aria-hidden="true" className="reg-tick tl" />
                <span aria-hidden="true" className="reg-tick tr" />
                <span aria-hidden="true" className="reg-tick bl" />
                <span aria-hidden="true" className="reg-tick br" />
                <h3 className="lane-card__name">{o.name}</h3>
                <p className="lane-card__line">{o.line}</p>
                <TeamVisual team={o.team} />
                <ul className="lane-card__roles">
                  {o.rows.map((r) => (
                    <li key={r.k}>
                      <span className="lane-card__who">{r.k}</span>
                      <span className="lane-card__role">{r.v}</span>
                      <span className="lane-card__spots" />
                    </li>
                  ))}
                </ul>
                <span className="lane-card__more">
                  {o.href === "/contact" ? "Get in touch" : o.name} <Icon name="arrow--right" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <h3 className="af-ways-sub">{CLIENTS_PAGE.howHeading}</h3>
          <Timeline spec={CONSULTING_TIMELINE} />
          <p style={{ margin: "16px 0 0" }}>
            <Link href="/clients/internships" className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>
              How an internship works →
            </Link>
          </p>
        </Reveal>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="primary" size="lg" href={QUOTE_CTA.href}>
            {QUOTE_CTA.label}
          </Button>
        </div>
      </div>
    </section>
  )
}

/** The close, on navy: why the Foundry exists, then the three doors again. */
function Close() {
  return (
    <section data-ground="navy" className="af-band af-close">
      <div aria-hidden="true" className="af-horizon-rule" />
      <div className="af-close-inner">
        <Reveal>
          <Eyebrow tone="on-dark">Our purpose</Eyebrow>
          <h2 className="af-close-purpose">{PURPOSE}</h2>
        </Reveal>
        <Doors label="Get involved, again" doors={CLOSE_DOORS} />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main>
        <Hero />
        <NameCarousel eyebrow={BUILDERS_STRIP_EYEBROW} items={BUILDERS_LOGOS} />
        <Work />
        <Leadership />
        <Build />
        <Ways />
        <Close />
      </main>
      <SiteFooter />
    </>
  )
}
