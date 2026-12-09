import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives"
import { ShowcaseCard } from "@/components/ds/ShowcaseCard"
import { WorkLibrary } from "@/components/WorkLibrary"
import {
  SCHOOL_FULL,
  WORK,
  WORK_HEADING,
  WORK_LEAD,
  WORK_PRODUCTS_HEADING,
  WORK_PRODUCTS_LEAD,
  WORK_TOOLS_HEADING,
  WORK_TOOLS_LEAD,
} from "@/lib/content"

export const metadata: Metadata = {
  title: "Our work",
  description: "Software and open-source tools built by AI Foundry students at the " + SCHOOL_FULL + ".",
  alternates: { canonical: "/work" },
}

/**
 * /work in two sections, each entry exactly once (Scott, 2026-12-09):
 * Products, with their screenshots, then the open-source tools with a Kind
 * filter. The header's counts are jump links to the two sections. Until
 * 2026-12-09 a numbered "Start with these" row of six sat above a library of
 * all fifteen, so six cards appeared twice.
 */
export default function WorkPage() {
  const products = WORK.filter((w) => w.kind === "Product")
  const tools = WORK.filter((w) => w.kind !== "Product")
  return (
    <>
      <SiteHeader />
      <main>
        <section style={{ padding: "64px 24px 0" }}>
          <Reveal style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <h1 className="work-h1">{WORK_HEADING}</h1>
            <p className="work-lead">{WORK_LEAD}</p>
            <p className="work-count">
              <a href="#products" className="link-draw">{products.length} products</a> ·{" "}
              <a href="#tools" className="link-draw">{tools.length} open-source tools</a>
            </p>
          </Reveal>
        </section>

        <section id="products" aria-labelledby="products-heading" className="work-section">
          <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <header className="work-section__head">
              <h2 id="products-heading" className="work-h2">{WORK_PRODUCTS_HEADING}</h2>
              <p className="work-sublead">{WORK_PRODUCTS_LEAD}</p>
            </header>
            <Stagger>
              <div className="work-grid">
                {products.map((it) => (
                  <StaggerItem key={it.name} style={{ height: "100%" }}>
                    <ShowcaseCard item={it} hideKind eager />
                  </StaggerItem>
                ))}
              </div>
            </Stagger>
          </div>
        </section>

        <section id="tools" aria-labelledby="tools-heading" className="work-section work-section--last">
          <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
            <header className="work-section__head">
              <h2 id="tools-heading" className="work-h2">{WORK_TOOLS_HEADING}</h2>
              <p className="work-sublead">{WORK_TOOLS_LEAD}</p>
            </header>
          </div>
          <WorkLibrary items={tools} />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
