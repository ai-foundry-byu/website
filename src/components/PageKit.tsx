import { Button } from "@/components/ds/Button"
import { Eyebrow } from "@/components/ds/Eyebrow"
import { SectionHeader } from "@/components/ds/SectionHeader"
import { Reveal } from "@/components/motion/MotionPrimitives"
import { NAV_CTA } from "@/lib/content"

/**
 * Shared pieces of the redesigned interior pages (2026-12-17): the navy page hero's heading and
 * lead, a section band with its plain-label heading, and the hairline list. Every page here uses
 * the same container, padding and rhythm the live interior pages use.
 */

export const H1_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: "var(--size-h1)",
  lineHeight: 1.05,
  margin: "14px 0 0",
  maxWidth: "22ch",
}

export const LEAD_STYLE: React.CSSProperties = {
  fontSize: "var(--size-body)",
  lineHeight: 1.55,
  color: "var(--text-on-dark-body)",
  maxWidth: "60ch",
  margin: "16px 0 0",
}

export const BODY_META: React.CSSProperties = { lineHeight: 1.55, color: "var(--text-meta)", margin: "14px 0 0", maxWidth: "70ch" }

export function HeroText({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <>
      {eyebrow ? (
        <Eyebrow tone="on-dark" style={{ color: "var(--af-mist)" }}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h1 className="af-head-dark" style={H1_STYLE}>
        {title}
      </h1>
      {lead ? <p style={LEAD_STYLE}>{lead}</p> : null}
    </>
  )
}

/** The one client action, Get in touch, to the contact form. The primary takes its colours from
 *  the ground (white on navy, royal on light), so one component serves both. */
export function GetInTouch({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Button variant="primary" size={size} href={NAV_CTA.href}>
      {NAV_CTA.label}
    </Button>
  )
}

type Ground = "white" | "recessed"

export function Band({
  title,
  lead,
  ground = "white",
  rule = false,
  id,
  children,
}: {
  title?: string
  lead?: string
  ground?: Ground
  /** A hairline above the band (two white bands in a row). */
  rule?: boolean
  id?: string
  children?: React.ReactNode
}) {
  return (
    <section
      id={id}
      style={{
        padding: "56px 24px 64px",
        background: ground === "recessed" ? "var(--surface-recessed)" : undefined,
        borderTop: rule ? "1px solid var(--border-hairline)" : undefined,
      }}
    >
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
        {title ? (
          <Reveal>
            <SectionHeader title={title} align="left" />
            {lead ? <p style={BODY_META}>{lead}</p> : null}
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  )
}

export function HairList({ items, style }: { items: React.ReactNode[]; style?: React.CSSProperties }) {
  return (
    <ul className="af-list" style={style}>
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  )
}
