import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { PrintLink } from "@/components/competition/PrintLink"
import { Bullets, DATES, DateTable, HostLine, SheetHead, body, h2, mailto } from "@/components/competition/Sheet"

export const metadata: Metadata = {
  title: "Sponsor the MBA Full-Stack Product Builder Case Competition",
  description:
    "March 3 to 6, 2027. Twelve teams of two MBA students build a working AI product in 36 hours and demo it for judges at BYU. Sponsors fund the prize pool and meet the teams. Hosted by the AI Foundry at BYU Marriott.",
  alternates: { canonical: "/competition/sponsors" },
}

export default function SponsorsPage() {
  return (
    <>
      <SiteHeader />
      <main className="print-sheet">
        <section style={{ padding: "64px 24px 64px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <SheetHead
              eyebrow={`For sponsors · ${DATES}`}
              title="Sponsor the competition"
              lead="MBA Full-Stack Product Builder Case Competition. Twelve teams of two MBA students each build a working AI product in 36 hours, then demo it for judges at BYU in Provo, Utah."
            />

            <h2 style={h2}>The competition</h2>
            <p style={body}>
              Every team builds against the same case: a specific prompt, written for this event, on using AI to build
              products that enhance human flourishing. Teams have 36 hours to carry an idea from a user problem to a
              working product. Each team is paired with an advisor from a leading AI lab or tech company. On Friday,
              March 5, every team demos at BYU, the finalists present, and a panel of judges picks the winners.
            </p>

            <h2 style={h2}>What sponsors get</h2>
            <Bullets
              items={[
                "Your logo in the event branding: site, materials, and venue.",
                "A seat on the judging panel.",
                "Time with the teams at the first round and at lunch.",
                "Your employees may serve as team advisors.",
              ]}
            />
            <p style={body}>
              Most of all, you see MBA students who can build with AI, not just pitch it, and you see the work up close.
            </p>

            <h2 style={h2}>The ask</h2>
            <p style={body}>
              We are looking for four sponsors at $3,000 each. Together that funds the $10,000 prize pool, plus lunch and
              event costs. In-kind support, such as API credits or technology for the teams, is also welcome. Any
              sponsorship agreement is signed by BYU, not by students.
            </p>

            <h2 style={h2}>Dates</h2>
            <DateTable />

            <div className="no-print" style={{ marginTop: "32px" }}>
              <Button variant="primary" size="lg" href={mailto("Sponsoring the MBA Product Builder Case Competition")}>
                Email Scott Murff about sponsoring
              </Button>
            </div>
            <PrintLink />

            <HostLine>
              Details for students: <a href="/competition">aifoundry.byu.edu/competition</a>.{" "}
            </HostLine>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
