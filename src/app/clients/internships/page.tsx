import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { TeamVisual, Timeline } from "@/components/ClientVisuals"
import { Band, GetInTouch, HairList, HeroText } from "@/components/PageKit"
import { Reveal } from "@/components/motion/MotionPrimitives"
import { CLIENTS_PAGE, INTERNSHIP_TEAM, INTERNSHIP_TIMELINE, INTERNSHIPS_PAGE, SCHOOL_FULL } from "@/lib/content"

export const metadata: Metadata = {
  title: "Foundry internships",
  description:
    "Foundry internships at the AI Foundry, " + SCHOOL_FULL + ": one or more students work on your priorities for 13 weeks, one semester.",
  alternates: { canonical: "/clients/internships" },
}

const H3: React.CSSProperties = { fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--size-h3)", margin: "0 0 10px", color: "var(--navy)" }

/**
 * Foundry internships for clients (redesign 2026-12-17, .mockups/site-2026-12/clients-internships.html).
 * It replaces /host, which redirects here (next.config.ts); the /host matching timeline and host
 * terms are not carried over.
 */
export default function InternshipsPage() {
  const p = INTERNSHIPS_PAGE
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <HeroText eyebrow={CLIENTS_PAGE.eyebrow} title={p.heading} lead={p.lead} />
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
              <GetInTouch size="lg" />
            </div>
          </Reveal>
        </section>

        <Band title={p.internHeading}>
          <Reveal>
            <TeamVisual team={INTERNSHIP_TEAM} bare />
          </Reveal>
          <Reveal>
            <dl className="courses" style={{ maxWidth: "760px" }}>
              {p.intern.map((r) => (
                <div key={r.k} className="courses__row">
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Band>

        <Band title={p.respHeading} ground="recessed">
          <Reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "48px" }}>
            <div>
              <h3 style={H3}>You provide</h3>
              <HairList items={p.youProvide} />
            </div>
            <div>
              <h3 style={H3}>The Foundry provides</h3>
              <HairList items={p.foundryProvides} />
            </div>
          </Reveal>
        </Band>

        <Band title={p.howHeading} id="how" rule>
          <Reveal>
            <Timeline spec={INTERNSHIP_TIMELINE} />
            <p className="caption" style={{ margin: "10px 0 0" }}>
              13 weeks, one semester.
            </p>
          </Reveal>
        </Band>

        <Band title={p.startHeading} lead={p.startLead} rule>
          <Reveal>
            <GetInTouch />
          </Reveal>
        </Band>
      </main>
      <SiteFooter />
    </>
  )
}
