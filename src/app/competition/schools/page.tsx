import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { PrintLink } from "@/components/competition/PrintLink"
import { Bullets, DATES, sheetMetadata, DateTable, HostLine, SheetHead, body, h2, mailto } from "@/components/competition/Sheet"

export const metadata: Metadata = sheetMetadata(
  "schools",
  "For MBA programs: MBA Full-Stack Product Builder Case Competition",
  "March 3 to 6, 2027. A case competition where teams of two MBA students build a working AI product in 36 hours and demo it for judges at BYU. How your program can back a team. Hosted by the AI Foundry at BYU Marriott.",
)

export default function SchoolsPage() {
  return (
    <>
      <SiteHeader />
      <main className="print-sheet">
        <section style={{ padding: "64px 24px 64px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <SheetHead
              eyebrow={`For MBA programs · ${DATES}`}
              title="Back a team from your program"
              lead="MBA Full-Stack Product Builder Case Competition. Teams of two MBA students build a working AI product in 36 hours, then demo it for judges at BYU in Provo, Utah."
            />

            <h2 style={h2}>What it is</h2>
            <p style={body}>
              Every team builds against the same case: a specific prompt, written for this event, on using AI to build
              products that enhance human flourishing. Teams of two MBA students from any business school apply, and
              twelve are selected. Each team is paired with an advisor from a leading AI lab or tech company. Building is
              remote. On Friday, March 5, every team demos at BYU, the finalists present, and judges pick the winners.
              Prizes total $10,000.
            </p>

            <h2 style={h2}>Why it matters for your students</h2>
            <Bullets
              items={[
                "MBAs prove they can build with AI, not just pitch it. Teams build a working product, not a pitch deck.",
                "They are judged by people who build AI products.",
                "Product judgment counts. Judges weigh the user problem, product judgment, a working demo and the business case, so it stays an MBA competition, not a contest for the one team with an engineer.",
              ]}
            />

            <h2 style={h2}>What we ask of your program</h2>
            <Bullets
              items={[
                "Share the competition with your students.",
                "Encourage and back a team that applies.",
                "Help that team cover travel to Provo for Friday.",
                "Name a faculty or staff contact for us.",
              ]}
            />

            <DateTable />

            <h2 style={h2}>Forward this</h2>
            <p style={body}>
              For students, the details and the application: <a href="/competition">aifoundry.byu.edu/competition</a>.
              For your colleagues, this page: <a href="/competition/schools">aifoundry.byu.edu/competition/schools</a>.
            </p>
            <blockquote
              className="no-print"
              style={{ ...body, margin: "14px 0 0", padding: "14px 18px", background: "var(--surface-recessed)", borderLeft: "3px solid var(--navy)" }}
            >
              The AI Foundry at BYU Marriott is hosting the MBA Full-Stack Product Builder Case Competition, March 3 to 5,
              2027, with optional skiing on Saturday, March 6. Teams of two MBA students build a working AI product in 36 hours, each with an advisor from a leading
              AI lab or tech company, then demo it for judges at BYU in Provo, Utah. $10,000 in prizes. Apply as a team at
              aifoundry.byu.edu/competition.
            </blockquote>

            <div className="no-print" style={{ marginTop: "32px" }}>
              <Button variant="primary" size="lg" href={mailto("MBA program contact for the Product Builder Case Competition")}>
                Name a contact for your program
              </Button>
            </div>
            <PrintLink />

            <HostLine />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
