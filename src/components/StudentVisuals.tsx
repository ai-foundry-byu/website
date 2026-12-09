import { Icon } from "@/components/ds/Icon"
import type { Seat } from "@/lib/content"

/* The /students figures (Scott, 2026-12-09: "it's not very visual"). Each one draws a fact the
   page already states: who is on a team, how many spots, how the two ways in meet, and how a
   class period divides. Colors: navy = second-year MBA, royal = undergraduate, a split dot =
   either. No new palette. */

const SEAT_LABEL: Record<Seat, string> = { mba: "second-year MBA", ug: "undergraduate", any: "MBA or undergraduate" }

function Dot({ seat, cx, cy, r }: { seat: Seat; cx: number; cy: number; r: number }) {
  if (seat === "any")
    return (
      <g>
        <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`} fill="var(--navy)" />
        <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`} fill="var(--royal)" opacity="0.55" />
      </g>
    )
  return <circle cx={cx} cy={cy} r={r} fill={seat === "mba" ? "var(--navy)" : "var(--royal)"} opacity={seat === "ug" ? 0.55 : 1} />
}

/** A team: its seats as dots, joined by a line to what the team works on. */
export function TeamGlyph({ team, partner }: { team: Seat[]; partner: string }) {
  const r = 12
  const gap = 30
  const w = team.length * gap
  return (
    <div className="team-glyph">
      <svg
        viewBox={`0 0 ${w + 48} 30`}
        width={w + 48}
        height={30}
        role="img"
        aria-label={`Team: ${team.map((t) => SEAT_LABEL[t]).join(", ")}, working with ${partner}`}
      >
        {team.map((t, i) => (
          <Dot key={i} seat={t} cx={r + 2 + i * gap} cy={15} r={r} />
        ))}
        <line x1={w - gap + r + 6} y1="15" x2={w + 32} y2="15" stroke="var(--border-input)" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x={w + 32} y="6" width="14" height="18" fill="none" stroke="var(--navy)" strokeWidth="1.5" />
      </svg>
      <span className="team-glyph__partner">{partner}</span>
    </div>
  )
}

/** Spots as squares, one per seat. */
export function Pips({ n, seat }: { n: number; seat: Seat }) {
  return (
    <span className="pips" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={"pips__pip pips__pip--" + seat} />
      ))}
    </span>
  )
}

export function SeatLegend() {
  return (
    <p className="seat-legend">
      <span>
        <svg width="12" height="12" aria-hidden="true">
          <circle cx="6" cy="6" r="6" fill="var(--navy)" />
        </svg>
        Second-year MBA
      </span>
      <span>
        <svg width="12" height="12" aria-hidden="true">
          <circle cx="6" cy="6" r="6" fill="var(--royal)" opacity="0.55" />
        </svg>
        Undergraduate
      </span>
      <span>
        <svg width="12" height="12" aria-hidden="true">
          <rect x="1" y="1" width="9" height="10" fill="none" stroke="var(--navy)" strokeWidth="1.5" />
        </svg>
        What the team works on
      </span>
    </p>
  )
}

type Step = { title: string; blurb?: string; points?: string[] }

function FlowBox({ step, strong = false }: { step: Step; strong?: boolean }) {
  return (
    <div className={"flow__box" + (strong ? " flow__box--strong" : "")}>
      <h3 className="flow__title">{step.title}</h3>
      {step.blurb ? <p className="flow__blurb">{step.blurb}</p> : null}
      {step.points ? (
        <ul className="flow__points">
          {step.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/** Two starting points that meet at one application, then a track. */
export function WaysInFlow({ ways, application, track }: { ways: Step[]; application: Step; track: Step }) {
  return (
    <div className="flow">
      <div className="flow__starts">
        {ways.map((w, i) => (
          <FlowBox key={w.title} step={{ ...w, title: `${i + 1}. ${w.title}` }} />
        ))}
      </div>
      <svg className="flow__join" viewBox="0 0 48 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 50 H20 V150 H0 M20 100 H44" fill="none" stroke="var(--royal)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="flow__down" aria-hidden="true">
        <Icon name="arrow--right" size={20} />
      </span>
      <FlowBox step={application} strong />
      <span className="flow__arrow" aria-hidden="true">
        <Icon name="arrow--right" size={20} />
      </span>
      <FlowBox step={track} />
    </div>
  )
}

/** One 75-minute class period, drawn to scale. */
export function ClassPeriodBar({ parts, heading, when }: { parts: { minutes: number; label: string }[]; heading: string; when: string }) {
  const total = parts.reduce((a, p) => a + p.minutes, 0)
  return (
    <figure className="period" aria-label={`${heading}, ${when}: ${parts.map((p) => `${p.minutes} minutes ${p.label}`).join(", ")}`}>
      <figcaption className="period__head">
        <span className="period__title">{heading}</span>
        <span className="period__when">{when}</span>
      </figcaption>
      <div className="period__bar">
        {parts.map((p, i) => (
          <div key={p.label} className={"period__seg period__seg--" + i} style={{ flexGrow: p.minutes, flexBasis: 0 }}>
            <span className="period__min">{p.minutes} min</span>
            <span className="period__label">{p.label}</span>
          </div>
        ))}
      </div>
      <p className="period__scale" aria-hidden="true">
        <span>0</span>
        <span>{total} min</span>
      </p>
    </figure>
  )
}
