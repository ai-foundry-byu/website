import type { Metadata } from "next"
import Image from "next/image"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { Icon } from "@/components/ds/Icon"
import { HairList, HeroText } from "@/components/PageKit"
import { Reveal } from "@/components/motion/MotionPrimitives"
import { FOUNDRY_PRODUCTS, PRODUCTS_PAGE, SCHOOL_FULL } from "@/lib/content"
import "./products.css"

export const metadata: Metadata = {
  title: "Products",
  description: "French 80/20, Smarter Sheet Music, AlbertiCAD and La Grandville: products built and run by the AI Foundry, " + SCHOOL_FULL + ".",
  alternates: { canonical: "/products" },
}

export default function ProductsPage() {
  const p = PRODUCTS_PAGE
  return (
    <>
      <SiteHeader />
      <main>
        <section className="af-page-hero" data-ground="navy">
          <div className="students-hero">
            <Reveal>
              <HeroText title={p.heading} />
              <p className="prod-lead">{p.lead}</p>
              <p className="prod-why">{p.why}</p>
            </Reveal>
            <Reveal>
              <p className="prod-index__lead">{p.portfolio}</p>
              <ul className="prod-index">
                {FOUNDRY_PRODUCTS.map((f) => (
                  <li key={f.id}>
                    <a href={`#${f.id}`}>
                      <Image src={f.logo} alt="" width={56} height={56} className="prod-index__logo" />
                      <span className="prod-index__text">
                        <span className="prod-index__name">{f.name}</span>
                        <span className="prod-index__mission">{f.mission}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <div className="prod-list">
          {FOUNDRY_PRODUCTS.map((f, i) => (
            <section key={f.id} id={f.id} aria-labelledby={`${f.id}-name`} className="prod">
              <a href={f.site.href} target="_blank" rel="noopener noreferrer" className="prod__shot">
                <Image src={f.image} alt={f.imageAlt} fill sizes="(max-width: 899px) 100vw, 680px" loading={i === 0 ? "eager" : "lazy"} style={{ objectFit: "cover" }} />
              </a>
              <div className="prod__body">
                <h2 id={`${f.id}-name`} className="prod__name">{f.name}</h2>
                <p className="prod__line">{f.line}</p>
                <HairList items={f.points} />
                <dl className="prod__facts">
                  <dt>For</dt>
                  <dd>{f.audience}</dd>
                  <dt>Runs on</dt>
                  <dd>{f.runsOn}</dd>
                  <dt>Today</dt>
                  <dd>{f.today}</dd>
                </dl>
                <a href={f.site.href} target="_blank" rel="noopener noreferrer" className="link-draw prod__visit">
                  {f.site.label}{" "}
                  <span className="arr">
                    <Icon name="arrow--up-right" size={16} />
                  </span>
                </a>
              </div>
            </section>
          ))}
        </div>

        <section className="prod-next">
          <div className="prod-next__in">
            {[p.students, p.clients].map((n) => (
              <div key={n.title}>
                <h2 className="prod-next__title">{n.title}</h2>
                <p>{n.body}</p>
                <Button variant="secondary" href={n.cta.href}>{n.cta.label}</Button>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
