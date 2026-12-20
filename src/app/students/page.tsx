import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { Icon } from "@/components/ds/Icon"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { ClassPeriodBar, WaysInFlow } from "@/components/StudentVisuals"
import { TeamRoom } from "@/components/TeamRoom"
import { ToolkitDiagram } from "@/components/ToolkitDiagram"
import { DrawRule, Reveal } from "@/components/motion/MotionPrimitives"
import {
  ALUMNI_LINE,
  HANDBOOK_EYEBROW,
  HANDBOOK_LEAD,
  HANDBOOK_LINKS,
  HANDBOOK_URL,
  JOIN_EYEBROW,
  JOIN_HEADING,
  NAV_ABOUT,
  APPLY_URL,
  COURSES_HEADING,
  COURSES_TERMS,
  APPLY_BLOCK,
  STUDENT_OPTIONS,
  TRACKS_EYEBROW,
  TRACKS_HEADING,
  TRACKS_LEAD,
  WAYS_IN,
  APPLICATION_STEP,
  TRACK_STEP,
  CLASS_PERIOD,
  CLASS_PERIOD_HEADING,
  BUILDER_RING,
  BUILDER_AXES,
  CONSULTANT_AXES,
  LEADERSHIP_EYEBROW,
  LEADERSHIP_HEADING,
  LEADERSHIP_LEAD,
  LEADERSHIP_LAB,
  LEADERSHIP_LEAD_ROLE,
  LEADERSHIP_ROLES,
  BUILDER_TITLE,
  CONSULTANT_RING,
  CONSULTANT_TITLE,
  SCHOOL_FULL,
  SELF_ASSESSMENT_URL,
  STANDING_EYEBROW,
  ROLE_MAP_ANCHOR,
  ROLE_MAP_LINK_LABEL,
  STANDING_LEAD,
  STUDENTS_EYEBROW,
  STUDENTS_HEADING,
  STUDENTS_LEAD,
} from "@/lib/content"

export const metadata: Metadata = {
  title: "For students",
  description:
    "How to join the AI Foundry at the " + SCHOOL_FULL + ": the Winter 2027 options for MBAs and undergraduates, 6 credits or 3 credits, how to apply, course numbers, and the handbook.",
  alternates: { canonical: "/students" },
}

/**
 * For students: the door for prospective and current students. The course
 * book is the handbook; this page points into it and does not copy it, so
 * the rules live in one place. Sign in is in the header for everyone.
 */
const NETWORK = NAV_ABOUT.items.find((l) => l.href === "/network")!

const BODY: React.CSSProperties = { fontSize: "15px", lineHeight: 1.55, color: "var(--text-meta)", margin: 0 }

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-draw"
      style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: 500, fontSize: "15px", color: "var(--royal)", textDecoration: "none" }}
    >
      {children}{" "}
      <span className="arr">
        <Icon name="launch" size={14} />
      </span>
    </a>
  )
}

export default function StudentsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <div className="students-hero">
          <Reveal>
            <Eyebrow tone="on-dark" style={{ color: "var(--af-mist)" }}>{STUDENTS_EYEBROW}</Eyebrow>
            <h1
              className="af-head-dark"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontStretch: "var(--w-plate)",
                fontSize: "var(--size-h1)",
                lineHeight: 1.05,
                letterSpacing: "-0.005em",
                margin: "14px 0 0",
                maxWidth: "22ch",
              }}
            >
              {STUDENTS_HEADING}
            </h1>
            <p style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-on-dark-body)", maxWidth: "60ch", margin: "16px 0 0" }}>
              {STUDENTS_LEAD}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
              <Button variant="primary" size="lg" href={APPLY_URL}>
                Apply
              </Button>
              <Button variant="outline" size="lg" href={HANDBOOK_URL}>
                Read the handbook
              </Button>
            </div>
          </Reveal>
          {/* The two profiles every student is measured on, the halves of the logo's O. */}
          <div className="students-hero__shapes">
            <figure style={{ margin: 0 }}>
              <ToolkitDiagram axes={BUILDER_RING} start={0} title={BUILDER_TITLE} onDark labels={false} maxWidth={220} />
              <figcaption className="students-hero__cap">
                {BUILDER_TITLE}
                <ul className="students-hero__skills">
                  {BUILDER_AXES.map((a) => (
                    <li key={a.name}>{a.name}</li>
                  ))}
                </ul>
              </figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <ToolkitDiagram axes={CONSULTANT_RING} start={-90} title={CONSULTANT_TITLE} onDark labels={false} maxWidth={220} />
              <figcaption className="students-hero__cap">
                {CONSULTANT_TITLE}
                <ul className="students-hero__skills">
                  {CONSULTANT_AXES.map((a) => (
                    <li key={a.name}>{a.name}</li>
                  ))}
                </ul>
              </figcaption>
            </figure>
          </div>
          </div>
        </section>

        <section aria-labelledby="tracks-heading" style={{ padding: "56px 24px 64px", position: "relative" }}>
          <DrawRule bleed />
          <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            <Reveal>
              <SectionHeader eyebrow={TRACKS_EYEBROW} title={TRACKS_HEADING} align="left" id="tracks-heading" />
              <p style={{ ...BODY, maxWidth: "70ch", marginTop: "14px" }}>{TRACKS_LEAD}</p>
            </Reveal>
            {STUDENT_OPTIONS.map((g) => (
              <Reveal key={g.heading}>
                <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--size-h3)", margin: "0 0 6px", color: "var(--navy)" }}>{g.heading}</h3>
                <p style={{ ...BODY, maxWidth: "70ch", margin: "0 0 16px" }}>{g.lead}</p>
                <div className={g.tracks.length === 1 ? "lane-cards lane-cards--one" : "lane-cards"}>
                  {g.tracks.map((t) => (
                    <Link key={t.href} href={t.href} className="lane-card reg-card">
                      <span aria-hidden="true" className="reg-tick tl" />
                      <span aria-hidden="true" className="reg-tick tr" />
                      <span aria-hidden="true" className="reg-tick bl" />
                      <span aria-hidden="true" className="reg-tick br" />
                      <span className="af-trk-ic" aria-hidden="true">
                        <Icon name={t.icon} size={32} />
                      </span>
                      <h3 className="lane-card__name">{t.name}</h3>
                      <p className="lanes__load" style={{ margin: 0 }}>{t.load}</p>
                      <p className="lane-card__line">{t.line}</p>
                      <ul className="lane-card__roles">
                        {t.rows.map((r) => (
                          <li key={r.k}>
                            <span className="lane-card__who">{r.k}</span>
                            <span className="lane-card__role">{r.v}</span>
                            <span className="lane-card__spots" />
                          </li>
                        ))}
                      </ul>
                      <span className="lane-card__more">
                        {t.more} <Icon name="arrow--right" size={16} />
                      </span>
                    </Link>
                  ))}
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div id="apply">
                <p style={{ margin: "0 0 6px" }}>{APPLY_BLOCK.line}</p>
                <p className="caption" style={{ margin: "0 0 18px", maxWidth: "80ch" }}>{APPLY_BLOCK.caption}</p>
                <Button variant="primary" href={APPLY_URL}>
                  Apply
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        <TeamRoom />

        <section aria-labelledby="lead-heading" style={{ padding: "56px 24px 64px", position: "relative" }}>
          <DrawRule bleed />
          <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            <Reveal>
              <SectionHeader eyebrow={LEADERSHIP_EYEBROW} title={LEADERSHIP_HEADING} align="left" id="lead-heading" />
              <p style={{ ...BODY, maxWidth: "70ch", marginTop: "14px" }}>{LEADERSHIP_LEAD}</p>
            </Reveal>
            <Reveal>
              <div className="lead">
                <div className="lead__lab">
                  <span className="lead__lab-title">{LEADERSHIP_LAB.title}</span>
                  <span className="lead__lab-detail">{LEADERSHIP_LAB.detail}</span>
                  <span className="lead__lab-blurb">{LEADERSHIP_LAB.blurb}</span>
                </div>
                <div className="lead__top">
                  <span className="lead__role">{LEADERSHIP_LEAD_ROLE.role}</span>
                  <span className="lead__detail">{LEADERSHIP_LEAD_ROLE.detail}</span>
                </div>
                <p className="lead__label">Eight Directors</p>
                <ul className="lead__grid">
                  {LEADERSHIP_ROLES.map((r) => (
                    <li key={r.role} className="lead__cell">
                      <span className="lead__role">
                        <span className="lead__prefix">Director of</span> {r.role}
                      </span>
                      <span className="lead__detail">{r.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="ways-heading" style={{ padding: "56px 24px 64px", position: "relative" }}>
          <DrawRule bleed />
          <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            <Reveal>
              <SectionHeader eyebrow={JOIN_EYEBROW} title={JOIN_HEADING} align="left" id="ways-heading" />
            </Reveal>
            <Reveal>
              <WaysInFlow ways={WAYS_IN} application={APPLICATION_STEP} track={TRACK_STEP} />
            </Reveal>
            <Reveal>
              <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--size-h3)", margin: "8px 0 14px", color: "var(--navy)" }}>{COURSES_HEADING}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "32px" }}>
                {COURSES_TERMS.map((t) => (
                  <div key={t.term}>
                    <p className="lanes__term">{t.term}</p>
                    <dl className="courses">
                      {t.rows.map((r) => (
                        <div key={r.label} className="courses__row">
                          <dt>{r.label}</dt>
                          <dd>{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {t.note ? <p className="caption" style={{ color: "var(--text-meta)", margin: "10px 0 0" }}>{t.note}</p> : null}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section style={{ padding: "56px 24px 64px", background: "var(--surface-recessed)" }}>
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <ClassPeriodBar parts={CLASS_PERIOD} heading={CLASS_PERIOD_HEADING} when="Tuesdays and Thursdays, 9:30 to 10:45 AM" />
          </Reveal>
        </section>

        <section style={{ padding: "56px 24px 64px", position: "relative" }}>
          <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "48px" }}>
            <Reveal style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <Eyebrow>{STANDING_EYEBROW}</Eyebrow>
              <p style={BODY}>{STANDING_LEAD}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "4px" }}>
                <OutLink href={SELF_ASSESSMENT_URL}>Take the Builder self-assessment</OutLink>
                <Link href="/approach" className="link-draw" style={{ fontWeight: 500, fontSize: "15px", color: "var(--royal)", textDecoration: "none" }}>
                  The Builder and the Consultant →
                </Link>
                <Link href={`/approach#${ROLE_MAP_ANCHOR}`} className="link-draw" style={{ fontWeight: 500, fontSize: "15px", color: "var(--royal)", textDecoration: "none" }}>
                  {ROLE_MAP_LINK_LABEL} →
                </Link>
              </div>
            </Reveal>
            <Reveal style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <Eyebrow>{HANDBOOK_EYEBROW}</Eyebrow>
              <p style={BODY}>{HANDBOOK_LEAD}</p>
              <ul style={{ listStyle: "none", margin: "4px 0 0", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "10px 24px" }}>
                {HANDBOOK_LINKS.map((l) => (
                  <li key={l.href}>
                    <OutLink href={l.href}>{l.label}</OutLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section style={{ padding: "28px 24px 40px", position: "relative" }}>
          <DrawRule bleed />
          <p style={{ maxWidth: "var(--container)", margin: "0 auto", fontSize: "15px", color: "var(--text-meta)" }}>
            {ALUMNI_LINE}{" "}
            <Link href={NETWORK.href} className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, textDecoration: "none" }}>
              {NETWORK.label} →
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
