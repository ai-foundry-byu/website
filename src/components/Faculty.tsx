import Image from "next/image"
import { Icon } from "@/components/ds/Icon"
import { FACULTY_MEMBERS, type FacultyMember } from "@/lib/content"

/**
 * The three Foundry faculty, from FACULTY_MEMBERS (the single source, redesign 2026-12-17).
 * Portraits rest mono with a navy tint and show color on hover, as TeamCard does, but in CSS
 * (globals.css .af-portrait, .af-fac-card), so these stay server components.
 */

/** The slim list: circle photo, name, Foundry title, employer line, education line. */
export function FacultyFaces({ dark = false, size = 64 }: { dark?: boolean; size?: number }) {
  return (
    <ul className={`af-faces${dark ? " af-faces--dark" : ""}`} style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {FACULTY_MEMBERS.map((f) => (
        <li key={f.name} className="af-face" style={{ fontSize: "inherit" }}>
          <span className="af-portrait" style={{ width: size, height: size }}>
            <Image src={f.photo} alt={f.name} fill sizes={`${size * 2}px`} style={{ objectFit: "cover" }} />
            <span className="af-tint" aria-hidden="true" />
          </span>
          <div>
            <div className="af-face__name">{f.name}</div>
            <div className="af-face__role">{f.title}</div>
            <div className="af-face__cred">{f.employer}</div>
            <div className="af-face__cred">{f.education}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="af-fac-block">
      <div className="af-fac-label">{label}</div>
      <ul className="af-fac-list">{children}</ul>
    </div>
  )
}

function Card({ f }: { f: FacultyMember }) {
  return (
    <div className="af-fac-card">
      <div className="af-fac-card__img">
        <Image src={f.photo} alt={f.name} fill sizes="(max-width: 899px) 100vw, 400px" style={{ objectFit: "cover" }} />
        <div className="af-tint" aria-hidden="true" />
      </div>
      <div className="af-fac-card__body">
        <h3 className="af-fac-card__name">{f.name}</h3>
        <span className="caption" style={{ color: "var(--text-meta)" }}>
          {f.title}
        </span>
        {f.current ? (
          <Block label="Current role">
            {f.current.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </Block>
        ) : null}
        <Block label="Experience">
          {f.experience.map((e) => (
            <li key={e.org}>
              <strong>{e.org}</strong>
              <span>{e.title}</span>
            </li>
          ))}
        </Block>
        <Block label="Education">
          {f.degrees.map((d) => (
            <li key={d.org + d.title}>
              <strong>{d.org}</strong>
              <span>{d.title}</span>
            </li>
          ))}
        </Block>
        {f.links ? (
          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap", marginTop: "8px" }}>
            {f.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: 500, fontSize: "13px", color: "var(--royal)", textDecoration: "none" }}
              >
                {l.label}{" "}
                <span className="arr">
                  <Icon name="launch" size={14} />
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

/** The full cards: three labeled blocks each (Current role, Experience, Education). */
export function FacultyCards() {
  return (
    <div className="af-team-grid">
      {FACULTY_MEMBERS.map((f) => (
        <Card key={f.name} f={f} />
      ))}
    </div>
  )
}
