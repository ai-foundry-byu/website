import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { Icon } from "@/components/ds/Icon"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { Pips } from "@/components/StudentVisuals"
import { TeamVisual } from "@/components/ClientVisuals"
import { MatchTimeline } from "@/components/MatchTimeline"
import { DrawRule, Reveal } from "@/components/motion/MotionPrimitives"
import {
  APPLY_CLOSES,
  APPLY_URL,
  LANES,
  LANE_PAGES,
  LANE_SLUGS,
  MATCH_NOTE,
  MATCH_STEPS_STUDENT,
  SCHOOL_FULL,
  TRACKS,
  laneHref,
  type LaneSlug,
} from "@/lib/content"

/**
 * One page per Winter 2027 track, one template (2026-12-11). The track's
 * name, roles and spots come from TRACKS, which /students also draws; the longer wording is
 * LANE_PAGES. Foundry Internships adds How it works: the matching timeline. Bring your own internship
 * has no roles or spots, so its page drops the Spots fact and the Roles section.
 */
/** Consulting and Products put an MBA and undergraduates on one team; Ventures and Internships are not teams. */
const ROLES_TITLE: Record<string, string> = {
  consulting: "Each team: one MBA and one undergraduate",
  products: "Each team: one MBA and two undergraduates",
  ventures: "Open to MBAs and undergraduates",
  internships: "Open to MBAs and undergraduates",
}

export const dynamicParams = false

export function generateStaticParams() {
  return LANE_SLUGS.map((lane) => ({ lane }))
}

const find = (slug: string) => {
  const track = TRACKS.find((t) => t.slug === slug)
  return track ? { track, page: LANE_PAGES[track.slug as LaneSlug] } : null
}

export async function generateMetadata({ params }: { params: Promise<{ lane: string }> }): Promise<Metadata> {
  const { lane } = await params
  const f = find(lane)
  if (!f) return {}
  return {
    title: f.track.name,
    description: `${f.track.name} at the AI Foundry, ${SCHOOL_FULL}: ${f.page.line} ${f.track.load.replace(" · ", ", ")}. Roles, course numbers and how to apply for Winter 2027.`,
    alternates: { canonical: laneHref(f.track.slug) },
  }
}

const BODY: React.CSSProperties = { fontSize: "15px", lineHeight: 1.55, color: "var(--text-meta)", margin: 0 }
const H3: React.CSSProperties = { fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--size-h3)", margin: "0 0 10px", color: "var(--navy)" }
const SECTION: React.CSSProperties = { padding: "56px 24px 64px", position: "relative" }
const INNER: React.CSSProperties = { maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }
const TWO_COL: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "48px" }

function List({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h3 style={H3}>{heading}</h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, borderBottom: "1px solid var(--border-hairline)" }}>
        {items.map((t) => (
          <li key={t} style={{ borderTop: "1px solid var(--border-hairline)", padding: "11px 0", fontSize: "15px", lineHeight: 1.5 }}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default async function LanePage({ params }: { params: Promise<{ lane: string }> }) {
  const { lane } = await params
  const f = find(lane)
  if (!f) notFound()
  const { track: t, page: p } = f
  const [credits, hours] = t.load.split(" · ")
  const roles = t.mba && t.ug ? ([["mba", t.mba, p.mbaMore], ["ug", t.ug, p.ugMore]] as const) : null
  const spots = !t.mba || !t.ug ? null : t.mba.n && t.ug.n ? `${t.mba.n + t.ug.n}` : t.mba.spots.replace(" spots shared", ", shared")
  const intern = t.slug === "internships"
  const others = TRACKS.filter((o) => o.slug !== t.slug)

  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <Link href="/students" className="link-draw" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "var(--af-mist)", textDecoration: "none" }}>
              <Icon name="arrow--right" size={14} style={{ transform: "rotate(180deg)" }} />
              All tracks
            </Link>
            <Eyebrow tone="on-dark" style={{ display: "block", color: "var(--af-mist)", marginTop: "22px" }}>
              Winter 2027 track
            </Eyebrow>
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
              {t.name}
            </h1>
            <p style={{ fontSize: "var(--size-body)", lineHeight: 1.55, color: "var(--text-on-dark-body)", maxWidth: "60ch", margin: "16px 0 0" }}>{p.line}</p>
            <ul className="lane-facts">
              <li>
                <span className="lane-facts__k">Credits</span>
                <span className="lane-facts__v">{credits}</span>
              </li>
              <li>
                <span className="lane-facts__k">Time</span>
                <span className="lane-facts__v">{hours}</span>
              </li>
              {spots ? (
                <li>
                  <span className="lane-facts__k">Spots</span>
                  <span className="lane-facts__v">{spots}</span>
                </li>
              ) : null}
            </ul>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
              <Button variant="primary" size="lg" href={APPLY_URL}>
                Apply
              </Button>
              {intern ? (
                <Button variant="outline" size="lg" href="#how-it-works">
                  How it works
                </Button>
              ) : null}
            </div>
          </Reveal>
        </section>

        <section aria-labelledby="who-heading" style={SECTION}>
          <div style={INNER}>
            <Reveal style={TWO_COL}>
              <div>
                <SectionHeader eyebrow={t.name} title="Who it's for" align="left" id="who-heading" />
                <p style={{ ...BODY, marginTop: "14px", maxWidth: "62ch" }}>{p.who}</p>
                <TeamVisual team={t.team} />
                <div style={{ marginTop: "24px" }}>
                  <p className="lanes__term">Course numbers, Winter 2027</p>
                  <p style={{ ...BODY, color: "var(--navy)" }}>{p.courses}</p>
                </div>
              </div>
              <List heading="A good fit" items={p.fit} />
            </Reveal>
          </div>
        </section>

        {roles ? (
        <section aria-labelledby="roles-heading" style={SECTION}>
          <DrawRule bleed />
          <div style={INNER}>
            <Reveal>
              <SectionHeader eyebrow="Roles" title={ROLES_TITLE[t.slug]} align="left" id="roles-heading" />
            </Reveal>
            <Reveal>
              <div className="roles">
              {roles.map(([k, l, more]) => (
                <div className="role" key={k}>
                  <span className="role__who">{LANES[k]}</span>
                  <h3 className="role__title">{l.role}</h3>
                  <p className="role__body">{more}</p>
                  <span className="lanes__spots">
                    {l.n ? <Pips n={l.n} seat={k} /> : null}
                    {l.spots}
                  </span>
                </div>
              ))}
              </div>
            </Reveal>
          </div>
        </section>
        ) : null}

        <section style={{ padding: "56px 24px 64px", background: "var(--surface-recessed)" }}>
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto", ...TWO_COL }}>
            <div>
              <List heading="What you give" items={p.give} />
              <p style={{ ...BODY, marginTop: "14px" }}>
                Team room: {t.teamRoom} in RB 227.{" "}
                <Link href="/students#team-room" className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, textDecoration: "none" }}>
                  The team room →
                </Link>
              </p>
            </div>
            <List heading="What you get" items={p.get} />
          </Reveal>
        </section>

        {intern ? (
          <section id="how-it-works" aria-labelledby="how-heading" style={{ ...SECTION, scrollMarginTop: "80px" }}>
            <div style={INNER}>
              <Reveal>
                <SectionHeader eyebrow="Matching with a partner company" title="How it works" align="left" id="how-heading" />
                <p style={{ ...BODY, marginTop: "14px", maxWidth: "70ch" }}>
                  Undergraduates who ask to be matched choose the partner companies they are interested in. Only those companies see
                  the student’s profile, and the offer comes from the company.
                </p>
              </Reveal>
              <Reveal>
                <MatchTimeline steps={MATCH_STEPS_STUDENT} label="How matching works, for students" />
                <p className="caption" style={{ color: "var(--text-meta)", margin: "14px 0 0" }}>
                  {MATCH_NOTE} Representing a company?{" "}
                  <Link href="/clients/internships" className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, textDecoration: "none" }}>
                    Foundry Internships for clients →
                  </Link>
                </p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="apply-heading" style={SECTION}>
          <DrawRule bleed />
          <div style={INNER}>
            <Reveal style={TWO_COL}>
              <div>
                <SectionHeader eyebrow="How to apply" title="One application" align="left" id="apply-heading" />
                <p style={{ ...BODY, marginTop: "14px", maxWidth: "56ch" }}>
                  Every track uses the same application. Choose {t.name} in it, and it asks for the items listed here. {APPLY_CLOSES}
                </p>
                <div style={{ marginTop: "24px" }}>
                  <Button variant="primary" href={APPLY_URL}>
                    Apply for Winter 2027
                  </Button>
                </div>
              </div>
              <List heading={`What the ${t.name} application asks for`} items={p.apply} />
            </Reveal>
          </div>
        </section>

        <section style={{ padding: "28px 24px 40px", position: "relative" }}>
          <DrawRule bleed />
          <nav aria-label="Other tracks" style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <p className="lanes__term">Other tracks</p>
            <div className="lane-other">
              {others.map((o) => (
                <Link key={o.slug} href={laneHref(o.slug)} className="link-draw" style={{ color: "var(--royal)", fontWeight: 500, fontSize: "15px", textDecoration: "none" }}>
                  {o.name} →
                </Link>
              ))}
            </div>
          </nav>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
