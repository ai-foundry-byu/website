import { Eyebrow } from "@/components/ds/Eyebrow"

/**
 * Shared skeleton for the competition audience pages (/competition/sponsors,
 * /judges, /schools). Same 760px column, body and h2 styles as Scott's
 * /competition page, so the pages read as one set. `print-sheet` is the hook
 * for the @media print rule in globals.css: "Print / Save as PDF" drops the
 * site chrome and gives a clean one-pager.
 */

export const DATES = "March 3 to 6, 2027"

export const body: React.CSSProperties = { fontSize: "var(--size-body)", lineHeight: 1.6, color: "var(--text-primary)", margin: "10px 0 0", maxWidth: "62ch" }
export const h2: React.CSSProperties = { fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "20px", margin: "36px 0 0", color: "var(--navy)" }
const list: React.CSSProperties = { ...body, paddingLeft: "1.2em", listStyle: "disc" }

export function SheetHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: React.ReactNode }) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontStretch: "var(--w-plate)",
          fontSize: "var(--size-h1)",
          lineHeight: 1.05,
          letterSpacing: "-0.005em",
          margin: "14px 0 0",
          color: "var(--navy)",
        }}
      >
        {title}
      </h1>
      <p style={{ ...body, fontSize: "19px", color: "var(--text-meta)" }}>{lead}</p>
    </>
  )
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul style={list}>
      {items.map((it, i) => (
        <li key={i} style={{ marginTop: i ? "6px" : 0 }}>
          {it}
        </li>
      ))}
    </ul>
  )
}

export const KEY_DATES: [string, string, string][] = [
  ["Wed., Mar. 3", "8 am", "Case released"],
  ["Thu., Mar. 4", "8 pm", "Entries due"],
  ["Fri., Mar. 5", "9 am", "First round: every team demos for judges, at BYU"],
  ["", "Noon", "Lunch and finalists announced"],
  ["", "1:15 pm", "Finalists present to the judges"],
  ["", "3:45 pm", "Winners announced"],
  ["Sat., Mar. 6", "", "Optional social day for teams and guests"],
]

export function DateTable({ rows = KEY_DATES }: { rows?: [string, string, string][] }) {
  return (
    <>
      <p style={{ ...body, fontSize: "14px", color: "var(--text-meta)", marginTop: "4px" }}>
        All times Mountain. Building is remote; Friday is in person at BYU in Provo, Utah.
      </p>
      <table style={{ borderCollapse: "collapse", width: "100%", marginTop: "12px", fontSize: "15px" }}>
        <tbody>
          {rows.map(([d, t, what], i) => (
            <tr key={i} style={{ borderTop: "1px solid var(--border-hairline)", borderBottom: i === rows.length - 1 ? "1px solid var(--border-hairline)" : undefined }}>
              <td style={{ padding: "9px 12px 9px 0", fontWeight: 600, whiteSpace: "nowrap", width: "130px" }}>{d}</td>
              <td style={{ padding: "9px 12px 9px 0", whiteSpace: "nowrap", width: "80px" }}>{t}</td>
              <td style={{ padding: "9px 0" }}>{what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export function HostLine({ children }: { children?: React.ReactNode }) {
  return (
    <p style={{ ...body, marginTop: "36px", fontSize: "15px", color: "var(--text-meta)" }}>
      Hosted by the AI Foundry, an experiential learning experience for MBA and undergraduate students within the BYU
      Marriott Strategy Program. {children}Questions: <a href="mailto:scott.murff@byu.edu">scott.murff@byu.edu</a>
    </p>
  )
}

export function mailto(subject: string) {
  return `mailto:scott.murff@byu.edu?subject=${encodeURIComponent(subject)}`
}
