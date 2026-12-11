import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { MatchTimeline } from "@/components/MatchTimeline"
import { DrawRule, Reveal } from "@/components/motion/MotionPrimitives"
import {
  HOST_AFTER,
  HOST_EYEBROW,
  HOST_HEADING,
  HOST_INTERN,
  HOST_LEAD,
  HOST_LISTING,
  HOST_LISTING_NOTE,
  HOST_TERMS,
  HOST_URL,
  MATCH_NOTE,
  MATCH_STEPS_COMPANY,
  SCHOOL_FULL,
  laneHref,
} from "@/lib/content"

export const metadata: Metadata = {
  title: "Host an intern",
  description:
    "Host an AI Foundry intern from the " + SCHOOL_FULL + ": what an intern does, what a host company agrees to, and how matching works.",
  alternates: { canonical: "/host" },
}

/**
 * For companies that host Foundry Internships students (2026-12-11). The
 * sign-up itself is in the app at /app/host; this page says what the company is signing up for.
 */
const BODY: React.CSSProperties = { fontSize: "15px", lineHeight: 1.55, color: "var(--text-meta)", margin: 0 }
const H3: React.CSSProperties = { fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--size-h3)", margin: "0 0 10px", color: "var(--navy)" }
const SECTION: React.CSSProperties = { padding: "56px 24px 64px", position: "relative" }
const INNER: React.CSSProperties = { maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }
const TWO_COL: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "48px" }

function List({ heading, items, ordered = false }: { heading?: string; items: string[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul"
  return (
    <div>
      {heading ? <h3 style={H3}>{heading}</h3> : null}
      <Tag style={{ listStyle: "none", margin: 0, padding: 0, borderBottom: "1px solid var(--border-hairline)" }}>
        {items.map((t, i) => (
          <li key={t} style={{ borderTop: "1px solid var(--border-hairline)", padding: "11px 0", fontSize: "15px", lineHeight: 1.5, display: "flex", gap: "14px" }}>
            {ordered ? <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-caption)", color: "var(--royal)", paddingTop: "3px" }}>{i + 1}</span> : null}
            <span>{t}</span>
          </li>
        ))}
      </Tag>
    </div>
  )
}

export default function HostPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <Reveal>
              <Eyebrow tone="on-dark" style={{ color: "var(--af-mist)" }}>{HOST_EYEBROW}</Eyebrow>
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
                  maxWidth: "18ch",
                }}
              >
                {HOST_HEADING}
              </h1>
              <p style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-on-dark-body)", maxWidth: "56ch", margin: "16px 0 0" }}>{HOST_LEAD}</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
                <Button variant="primary" href={HOST_URL}>
                  Register your company
                </Button>
                <Button variant="outline" href="#how-it-works">
                  How matching works
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="intern-heading" style={SECTION}>
          <div style={INNER}>
            <Reveal style={TWO_COL}>
              <div>
                <SectionHeader eyebrow="The intern" title="What an intern does." align="left" id="intern-heading" />
                <p style={{ ...BODY, marginTop: "14px", maxWidth: "56ch" }}>
                  Interns are enrolled in Foundry Internships, STRAT 477R, for course credit. A faculty member mentors every intern.{" "}
                  <Link href={laneHref("internships")} className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, textDecoration: "none" }}>
                    The track for students →
                  </Link>
                </p>
              </div>
              <List items={HOST_INTERN} />
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="terms-heading" style={{ padding: "56px 24px 64px", background: "var(--surface-recessed)" }}>
          <div style={INNER}>
            <Reveal>
              <SectionHeader eyebrow="Your listing" title="What you list, and what you agree to." align="left" id="terms-heading" />
            </Reveal>
            <Reveal style={TWO_COL}>
              <div>
                <List heading="Each internship lists" items={HOST_LISTING} />
                <p className="caption" style={{ color: "var(--text-meta)", margin: "10px 0 0" }}>{HOST_LISTING_NOTE}</p>
              </div>
              <List heading="The host terms" items={HOST_TERMS} ordered />
            </Reveal>
          </div>
        </section>

        <section id="how-it-works" aria-labelledby="how-heading" style={{ ...SECTION, scrollMarginTop: "80px" }}>
          <div style={INNER}>
            <Reveal>
              <SectionHeader eyebrow="Matching" title="How matching works." align="left" id="how-heading" />
              <p style={{ ...BODY, marginTop: "14px", maxWidth: "70ch" }}>
                Students apply first and choose the companies they are interested in. You see the profiles of students interested in your company.
                Interviews are set up by email, and the offer is yours to make.
              </p>
            </Reveal>
            <Reveal>
              <MatchTimeline steps={MATCH_STEPS_COMPANY} label="How matching works, for companies" />
              <p className="caption" style={{ color: "var(--text-meta)", margin: "14px 0 0" }}>{MATCH_NOTE}</p>
            </Reveal>
            <Reveal style={{ maxWidth: "640px" }}>
              <List heading="Once your intern starts" items={HOST_AFTER} />
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="register-heading" style={SECTION}>
          <DrawRule bleed />
          <div style={INNER}>
            <Reveal>
              <SectionHeader eyebrow="Get started" title="Register your company." align="left" id="register-heading" />
              <p style={{ ...BODY, marginTop: "14px", maxWidth: "60ch" }}>
                Registration is in the AI Foundry app. Foundry faculty approve each company, then you list your internships.
              </p>
              <div style={{ marginTop: "24px" }}>
                <Button variant="primary" href={HOST_URL}>
                  Register your company
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
