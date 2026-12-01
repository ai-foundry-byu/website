import type { Metadata } from "next"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { Button } from "@/components/ds/Button"
import { PrintLink } from "@/components/competition/PrintLink"
import { DateTable, sheetMetadata, HostLine, SheetHead, body, h2, mailto } from "@/components/competition/Sheet"

export const metadata: Metadata = sheetMetadata(
  "judges",
  "Judge or advise: MBA Full-Stack Product Builder Case Competition",
  "Friday, March 5, 2027, at BYU. Judge twelve MBA teams demoing working AI products, or advise one team through the 36-hour build that runs March 3 and 4. Hosted by the AI Foundry at BYU Marriott.",
)

const FRIDAY: [string, string, string][] = [
  ["Fri., Mar. 5", "9 am", "First round: every team demos for judges"],
  ["", "Noon", "Lunch and finalists announced"],
  ["", "1:15 pm", "Finalists present to the judges"],
  ["", "3:45 pm", "Winners announced"],
]

export default function JudgesPage() {
  return (
    <>
      <SiteHeader />
      <main className="print-sheet">
        <section style={{ padding: "64px 24px 64px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <SheetHead
              eyebrow="For judges and advisors · Friday, March 5, 2027"
              title="Judge or advise"
              lead="MBA Full-Stack Product Builder Case Competition. Twelve teams of two MBA students each build a working AI product in 36 hours. We need people who build AI products to advise them and to judge at BYU."
            />

            <h2 style={h2}>Two ways to help</h2>
            <p style={body}>
              <strong>Judge.</strong> Spend Friday, March 5, at BYU in Provo, Utah, from 9 am to about 4 pm Mountain.
              You judge first-round demos in the morning, then the finalists in the afternoon, and help pick the
              winners.
            </p>
            <p style={body}>
              <strong>Advise.</strong> You are matched with one team. You help them during the build on Wednesday and
              Thursday, March 3 and 4, remotely and on your own schedule. On Friday you join the
              panel of judges. You do not score your own team.
            </p>

            <DateTable rows={FRIDAY} title="What Friday looks like" />

            <h2 style={h2}>How teams are judged</h2>
            <p style={body}>
              Judges weigh the user problem, product judgment, a working demo and the business case.
            </p>

            <h2 style={h2}>What we ask</h2>
            <p style={body}>
              Judges and advisors travel to BYU at their own expense. Lunch on Friday is provided. To advise, sign up at{" "}
              <a href="/competition/advise">aifoundry.byu.edu/competition/advise</a> and we will be in touch about
              matching. To judge only, email Scott Murff at scott.murff@byu.edu.
            </p>

            <div className="no-print" style={{ marginTop: "32px", display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
              <Button variant="primary" size="lg" href="/competition/advise">
                Sign up to advise
              </Button>
              <Button variant="secondary" size="lg" href={mailto("Judging the MBA Product Builder Case Competition")}>
                Email Scott about judging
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
