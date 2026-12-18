import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Band, GetInTouch, HairList, HeroText } from "@/components/PageKit"
import { Reveal } from "@/components/motion/MotionPrimitives"
import { CLIENTS_PAGE, DATA_PAGE, SCHOOL_FULL } from "@/lib/content"

export const metadata: Metadata = {
  title: "Data and AI",
  description: "How AI Foundry teams at the " + SCHOOL_FULL + " handle client data and which AI accounts they use.",
  alternates: { canonical: "/data" },
}

/**
 * Data and AI (redesign 2026-12-17, .mockups/site-2026-12/data.html): what holds in every setup,
 * then the three setups, a table on wide screens and one card per setup on phones. No regulated
 * data, business associate agreement or counsel wording, and no engagement terms: those are in the
 * client guide sent after a first conversation.
 */
export default function DataPage() {
  const p = DATA_PAGE
  const every = [
    <>
      <strong style={{ fontWeight: 600 }}>Ownership.</strong> You own the work the team delivers.
    </>,
    <>
      <strong style={{ fontWeight: 600 }}>Confidentiality.</strong> Students work under confidentiality obligations. You may also have them sign your own NDA.
    </>,
    <>
      <strong style={{ fontWeight: 600 }}>AI accounts.</strong> Personal AI accounts are never used with your data.
    </>,
    <>
      <strong style={{ fontWeight: 600 }}>Model training.</strong> The Foundry’s Claude Team plan does not allow your data to train AI models. Anthropic’s{" "}
      <a href={p.commercialTerms} target="_blank" rel="noopener noreferrer" className="link-draw" style={{ color: "var(--royal)", textDecoration: "none", fontWeight: 500 }}>
        Commercial Terms
      </a>{" "}
      bar training on customer content unless an organization opts in; the Foundry does not opt in.
    </>,
  ]
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <HeroText eyebrow={CLIENTS_PAGE.eyebrow} title={p.heading} lead={p.lead} />
          </Reveal>
        </section>

        <Band title={p.everyHeading}>
          <Reveal style={{ maxWidth: "820px" }}>
            <HairList items={every} />
          </Reveal>
        </Band>

        <Band title={p.setupsHeading} lead={p.setupsLead} ground="recessed">
          <Reveal>
            <div className="af-setups-table">
              <div className="af-table-wrap">
                <table className="af-table">
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>
                        <span className="sr-only">Setting</span>
                      </th>
                      {p.setups.map((name, i) => (
                        <th key={name} scope="col">
                          <span>Setup {i + 1}</span>
                          {name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p.rows.map((r) => (
                      <tr key={r.k}>
                        <th scope="row" style={{ fontWeight: 400, textTransform: "none", letterSpacing: "normal", fontSize: "16px", color: "var(--text-meta)", borderBottom: "1px solid var(--border-hairline)", padding: "10px 16px 10px 0", verticalAlign: "top" }}>
                          {r.k}
                        </th>
                        {r.v.map((v, i) => (
                          <td key={i}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="af-setups">
              {p.setups.map((name, i) => (
                <div key={name} className="af-setup">
                  <div className="af-setup__n">Setup {i + 1}</div>
                  <div className="af-setup__t">{name}</div>
                  <dl className="courses">
                    {p.rows.map((r) => (
                      <div key={r.k} className="courses__row">
                        <dt>{r.k}</dt>
                        <dd>{r.v[i]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Reveal>
        </Band>

        <Band rule>
          <Reveal style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
            <p style={{ margin: 0 }}>{p.closing}</p>
            <GetInTouch />
          </Reveal>
        </Band>
      </main>
      <SiteFooter />
    </>
  )
}
