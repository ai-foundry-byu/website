import Image from "next/image"
import Link from "next/link"
import { AFBuild } from "@/components/AFBuild"
import { LINKEDIN_LINK, NAV_ALL, PROGRAM, QUOTE_CTA, SCHOOL_FULL, SPONSOR_LABEL, SPONSORS } from "@/lib/content"

/**
 * Footer. Port of design_handoff .../navigation/Footer.jsx onto the repo's
 * nav content. Navy ground, so text runs Plex 300 (the on-dark optical
 * fix) and soft text is white at 75%. Royal never appears as text here.
 * Since the redesign (2026-12-17) Roadmap and the monthly update are off the footer (both
 * pages still exist) and Data and AI follows Legal.
 */
/**
 * Legal sits near the end. It is the only footer entry that is not a
 * destination anyone browses to on purpose: it is there because a privacy
 * notice nobody can find is not a notice, and because external verification
 * flows look for exactly this link in exactly this place. BYU's own footers
 * (byu.edu, marriott.byu.edu) carry the same one link and nothing else.
 */
const LEGAL_LINK = { label: "Legal", href: "/legal" }
const DATA_LINK = { label: "Data and AI", href: "/data" }

const SPONSOR = SPONSORS[0]

const FOOTER_LINKS = [...NAV_ALL, QUOTE_CTA, LEGAL_LINK, DATA_LINK]

export function SiteFooter() {
  return (
    <footer data-ground="navy" className="mt-auto" style={{ background: "var(--surface-inverse)", color: "#fff" }}>
      <div style={{ maxWidth: "calc(var(--container) + 2 * var(--container-pad))", margin: "0 auto", padding: "56px var(--container-pad) 32px" }}>
        {/* The bar's lockup, white on navy: the BYU Strategy program logo (linked to its site, so it
            also says whose program this is), a hairline, AI FOUNDRY. It replaces the old BYU
            Marriott lockup and the separate "A program of" logo, which repeated it (2026-11-26). */}
        <div className="af-lockup af-lockup-dark">
          <a href={SPONSOR.href} aria-label={`${SPONSOR_LABEL} ${SPONSOR.name}, ${SCHOOL_FULL}`}>
            <Image src={SPONSOR.logoWhite} alt="" width={SPONSOR.width} height={SPONSOR.height} className="af-lockup-parent" />
          </a>
          <span className="af-lockup-rule" aria-hidden="true" />
          <AFBuild theme="dark" id="af-foot-wn" build={false} className="af-lockup-mark" />
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3" style={{ marginTop: "32px" }}>
          {FOOTER_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="no-underline link-draw"
              style={{ fontFamily: "var(--font-body)", fontWeight: 300, fontSize: "var(--size-ui)", color: "var(--text-on-dark-soft)" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3" style={{ borderTop: "1px solid rgba(255,255,255,.2)", marginTop: "28px", paddingTop: "20px" }}>
          <p className="caption" style={{ color: "var(--text-on-dark-soft)", fontWeight: 300, margin: 0 }}>
            © {new Date().getFullYear()} {PROGRAM}, {SCHOOL_FULL}. Provo, Utah.
          </p>
          <a
            href={LINKEDIN_LINK.href}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline link-draw"
            style={{ fontFamily: "var(--font-body)", fontWeight: 300, fontSize: "var(--size-ui)", color: "var(--text-on-dark-soft)" }}
          >
            {LINKEDIN_LINK.label}
          </a>
        </div>
      </div>
    </footer>
  )
}
