import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { Icon } from "@/components/ds/Icon"
import { FacultyFaces } from "@/components/Faculty"
import { Steps, TeamVisual, Timeline } from "@/components/ClientVisuals"
import { Band, GetInTouch, HeroText } from "@/components/PageKit"
import { Reveal } from "@/components/motion/MotionPrimitives"
import { CLIENT_OFFERS, CLIENT_PROFILE_LINE, CLIENT_PROFILE_LINK, CLIENTS_PAGE, CONSULTING_TIMELINE, FACULTY_LINE, ROLE_MAP_ANCHOR, LEADERSHIP_LABEL, SCHOOL_FULL } from "@/lib/content"

export const metadata: Metadata = {
  title: "Ways to work with us",
  description:
    "Foundry Consulting and Foundry Internships at the AI Foundry, " + SCHOOL_FULL + ": teams led by BYU faculty, 13 weeks, one semester.",
  alternates: { canonical: "/clients" },
}

/**
 * For clients, the overview (redesign 2026-12-17, .mockups/site-2026-12/clients.html): the two
 * offers side by side, the engagement timeline, a pointer to Data and AI, and how to start.
 * No fees, billing, agreements or student pay on this page (BUILD-NOTES, global rules).
 */
export default function ClientsPage() {
  const p = CLIENTS_PAGE
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <div className="students-hero">
            <Reveal>
              <HeroText eyebrow={p.eyebrow} title={p.heading} lead={FACULTY_LINE} />
              <p style={{ margin: "14px 0 0", fontSize: "var(--size-ui)", lineHeight: 1.5, color: "var(--text-on-dark-body)" }}>
                {CLIENT_PROFILE_LINE}{" "}
                <Link href={`/approach#${ROLE_MAP_ANCHOR}`} className="link-draw" style={{ color: "var(--af-mist)", fontWeight: 500, textDecoration: "none" }}>
                  {CLIENT_PROFILE_LINK} →
                </Link>
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
                <GetInTouch size="lg" />
              </div>
            </Reveal>
            <Reveal style={{ alignSelf: "center", display: "flex", flexDirection: "column", gap: "18px" }}>
              <Eyebrow tone="on-dark" style={{ color: "var(--af-mist)" }}>
                {LEADERSHIP_LABEL}
              </Eyebrow>
              <FacultyFaces dark size={60} />
            </Reveal>
          </div>
        </section>

        <Band title={p.optionsHeading}>
          <Reveal>
            <div className="lane-cards">
              {CLIENT_OFFERS.map((o) => (
                <Link key={o.href} href={o.href} className="lane-card reg-card">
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
                    {o.name} <Icon name="arrow--right" size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </Band>

        <Band title={p.howHeading} rule>
          <Reveal>
            <Timeline spec={CONSULTING_TIMELINE} />
            <p className="caption" style={{ margin: "10px 0 0" }}>
              {p.howCaption}
            </p>
          </Reveal>
        </Band>

        <Band ground="recessed">
          <Reveal>
            <p style={{ margin: 0 }}>
              {p.dataLine}{" "}
              <Link href={p.dataLink.href} className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>
                {p.dataLink.label} →
              </Link>
            </p>
          </Reveal>
        </Band>

        <Band title={p.startHeading} lead={p.startLead} rule>
          <Reveal>
            <Steps steps={p.steps} />
          </Reveal>
          <Reveal>
            <GetInTouch />
          </Reveal>
        </Band>
      </main>
      <SiteFooter />
    </>
  )
}
