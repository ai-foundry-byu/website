/* All-caps label. tone: accent (royal), meta (slate), on-dark.
   Port of design_handoff .../display/Eyebrow.jsx. */
const COLORS: Record<string, string> = {
  accent: "var(--accent)",
  meta: "var(--text-meta)",
  "on-dark": "rgba(255,255,255,.65)",
}

export function Eyebrow({
  children,
  tone = "accent",
  style,
}: {
  children: React.ReactNode
  tone?: "accent" | "meta" | "on-dark"
  style?: React.CSSProperties
}) {
  return (
    <span
      style={{
        fontFamily: "var(--font-display)",
        /* Type option B (2026-12-17): Plex Sans 600, 12.5px, uppercase, 0.06em. */
        fontWeight: 600,
        fontSize: "12.5px",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        lineHeight: 1.2,
        color: COLORS[tone] || COLORS.accent,
        display: "inline-block",
        ...style,
      }}
    >
      {children}
    </span>
  )
}
