import Image from "next/image"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { DrawRule, Reveal, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives"
import { TeamCard } from "@/components/ds/TeamCard"
import { FacultyCards } from "@/components/Faculty"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { ValueRow } from "@/components/ds/ValueRow"
import {
  ABOUT_EYEBROW,
  ABOUT_HEADING,
  ABOUT_LEAD,
  BUILDERS_EYEBROW,
  CULTURE_DOUBLE_CLICK_LEAD,
  CULTURE_EYEBROW,
  CULTURE_LEAD,
  CULTURE_COMMITMENTS,
  CONSTITUTION_LINK,
  LEADERSHIP_LABEL,
  LEADERSHIP_LINE,
  SCHOOL_FULL,
  SPONSOR_LABEL,
  SPONSOR_NAMES,
  SPONSORS,
  TEAM,
} from "@/lib/content"

export const metadata: Metadata = {
  title: "About us",
  description:
    "The people behind AI Foundry, an experiential learning program of " +
    SPONSOR_NAMES +
    " at the " +
    SCHOOL_FULL +
    ".",
  alternates: { canonical: "/about" },
}

/**
 * About, rebuilt to design_handoff .../ui_kits/about: intro, Foundry
 * Leadership as three full faculty cards (redesign 2026-12-17), the team as compact photo cards (headshots
 * rest in navy-tinted monochrome, full color on hover), then culture as
 * expanding rows with credits.
 *
 * Each card renders the member's bio and LinkedIn link from TEAM — the
 * record that backs the employer claims. Roster order is presentation:
 * staff roles first, undergraduates after, each group in content.ts order.
 */
const STAFF = TEAM.filter((m) => m.role !== "Undergraduate")
const UNDERGRADS = TEAM.filter((m) => m.role === "Undergraduate")
const ROSTER = [...STAFF, ...UNDERGRADS]

/** Culture rows: principles then the Foundry's own practices, credit in parens. */

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <Eyebrow tone="on-dark" style={{ color: "var(--af-mist)" }}>{ABOUT_EYEBROW}</Eyebrow>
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
              }}
            >
              {ABOUT_HEADING}
            </h1>
            <p style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-on-dark-body)", maxWidth: "60ch", margin: "16px 0 0" }}>
              {ABOUT_LEAD}
            </p>
          </Reveal>
        </section>

        {/* Foundry Leadership (redesign 2026-12-17): the three faculty as full cards, above the
            student builders. #team is the About menu's "Our team" and the home band's link. */}
        <section id="team" style={{ padding: "56px 24px 48px" }}>
          <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
            <Reveal>
              <SectionHeader title={LEADERSHIP_LABEL} align="left" />
              <p style={{ lineHeight: 1.55, color: "var(--text-meta)", margin: "14px 0 0", maxWidth: "70ch" }}>{LEADERSHIP_LINE}</p>
            </Reveal>
            <Reveal>
              <FacultyCards />
            </Reveal>
          </div>
        </section>

        <section style={{ padding: "0 24px 64px" }}>
          <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <h2 className="sr-only">{BUILDERS_EYEBROW}</h2>
            <div style={{ marginBottom: "20px" }}>
              <Eyebrow>{BUILDERS_EYEBROW}</Eyebrow>
            </div>
            <Stagger style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" }}>
              {ROSTER.map((m) => (
                <StaggerItem key={m.name}>
                  <TeamCard name={m.name} role={m.role} bio={m.bio} linkedin={m.linkedin} photo={m.photo} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        <section style={{ padding: "56px 24px 40px", position: "relative" }}>
          <DrawRule bleed />
          <Reveal style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <Eyebrow>{SPONSOR_LABEL}</Eyebrow>
            <h2 className="sr-only">{SPONSOR_NAMES}</h2>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "40px", margin: "20px 0 0" }}>
              {SPONSORS.map((sp) => (
                <a key={sp.href} href={sp.href} aria-label={sp.name}>
                  <Image src={sp.logo} alt={sp.name} width={sp.width} height={sp.height} style={{ height: "56px", width: "auto" }} />
                </a>
              ))}
            </div>
            {SPONSORS.map((sp) => (
              <p key={sp.href} style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-meta)", maxWidth: "60ch", margin: "16px auto 0" }}>
                {sp.blurb}{" "}
                <a href={sp.href} className="link-draw" style={{ color: "var(--royal)", whiteSpace: "nowrap" }}>
                  {sp.href.replace(/^https:\/\//, "")}
                </a>
              </p>
            ))}
          </Reveal>
        </section>

        <section style={{ padding: "56px 24px 64px", position: "relative" }}>
          <DrawRule bleed />
          <Reveal style={{ maxWidth: "760px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "14px" }}>
              <Eyebrow>{CULTURE_EYEBROW}</Eyebrow>
            </div>
            <p style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-primary)", textAlign: "center", margin: "0 0 8px" }}>
              {CULTURE_LEAD}
            </p>
            <p className="caption" style={{ color: "var(--text-meta)", textAlign: "center", margin: "0 0 32px" }}>
              {CULTURE_DOUBLE_CLICK_LEAD}
            </p>
            <div style={{ borderBottom: "1px solid var(--border-strong)" }}>
              {CULTURE_COMMITMENTS.map((c, i) => (
                <ValueRow
                  key={c.title}
                  name={`${i + 1}. ${c.title}`}
                  body={
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "8px" }}>
                      {c.principles.map((p) => (
                        <li key={p.name}>
                          <strong style={{ fontWeight: 600 }}>{p.name}.</strong> {p.mean}
                        </li>
                      ))}
                    </ul>
                  }
                />
              ))}
            </div>
            <p style={{ margin: "20px 0 0", textAlign: "center" }}>
              <a href={CONSTITUTION_LINK.href} className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>
                {CONSTITUTION_LINK.label} →
              </a>
            </p>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
