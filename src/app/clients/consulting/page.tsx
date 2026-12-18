import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Icon } from "@/components/ds/Icon"
import { FacultyCards } from "@/components/Faculty"
import { TeamVisual, Timeline } from "@/components/ClientVisuals"
import { Band, GetInTouch, HairList, HeroText } from "@/components/PageKit"
import { DrawRule, Reveal } from "@/components/motion/MotionPrimitives"
import { CLIENTS_PAGE, CONSULTING_PAGE, CONSULTING_TEAM, CONSULTING_TIMELINE, LEADERSHIP_LABEL, LEADERSHIP_LINE, SCHOOL_FULL } from "@/lib/content"

export const metadata: Metadata = {
  title: "Foundry Consulting",
  description:
    "Foundry Consulting at the AI Foundry, " + SCHOOL_FULL + ": a faculty-led team scopes and delivers a defined outcome in 13 weeks, one semester.",
  alternates: { canonical: "/clients/consulting" },
}

/** Foundry Consulting (redesign 2026-12-17, .mockups/site-2026-12/clients-consulting.html). */
export default function ConsultingPage() {
  const p = CONSULTING_PAGE
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <Link
              href={p.back.href}
              className="link-draw"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "var(--af-mist)", textDecoration: "none", marginBottom: "18px" }}
            >
              <Icon name="arrow--left" size={14} />
              {p.back.label}
            </Link>
            <div>
              <HeroText eyebrow={CLIENTS_PAGE.eyebrow} title={p.heading} lead={p.lead} />
            </div>
            <ul className="lane-facts">
              {p.facts.map((f) => (
                <li key={f.k}>
                  <span className="lane-facts__k">{f.k}</span>
                  <span className="lane-facts__v">{f.v}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
              <GetInTouch size="lg" />
            </div>
          </Reveal>
        </section>

        <Band title={p.getHeading}>
          <Reveal style={{ maxWidth: "760px" }}>
            <HairList items={p.get} />
          </Reveal>
        </Band>

        <Band title={p.teamHeading} lead={p.teamLead} ground="recessed">
          <Reveal>
            <TeamVisual team={CONSULTING_TEAM} bare />
          </Reveal>
          <Reveal>
            <div className="roles" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
              {p.roles.map((r) => (
                <div key={r.title} className="role">
                  <span className="role__who">{r.who}</span>
                  <h3 className="role__title">{r.title}</h3>
                  <p className="role__body">{r.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Band>

        <Band title={LEADERSHIP_LABEL} lead={LEADERSHIP_LINE}>
          <Reveal>
            <FacultyCards />
          </Reveal>
        </Band>

        <Band title={p.howHeading} rule>
          <Reveal>
            <Timeline spec={CONSULTING_TIMELINE} />
            <p className="caption" style={{ margin: "10px 0 0" }}>
              13 weeks, one semester.
            </p>
          </Reveal>
          <Reveal>
            <GetInTouch />
          </Reveal>
        </Band>

        <section style={{ padding: "28px 24px 40px", position: "relative" }}>
          <DrawRule bleed />
          <nav aria-label="Other option" style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <p className="lanes__term">{p.otherLabel}</p>
            <div className="lane-other">
              <Link href={p.other.href} className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>
                {p.other.label} →
              </Link>
            </div>
          </nav>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
