"use client"

import { useState } from "react"
import { ShowcaseCard } from "@/components/ds/ShowcaseCard"
import { WORK_KINDS, type WorkItem, type WorkKind } from "@/lib/content"

/**
 * The open-source half of /work: every repo once, with one row of Kind
 * chips to narrow it. Products sit in their own section above, so nothing
 * on the page appears twice (Scott, 2026-12-09).
 *
 * Search, sort and the Status facet were dropped on the same date: with
 * twelve entries that are all open source they added controls without
 * adding choices. The grid keeps the curated order from content.ts WORK.
 *
 * No entrance motion on the grid: it is the thing you filter, and a
 * whileInView reveal on a grid this tall never reaches its threshold on a
 * phone.
 */
export function WorkLibrary({ items }: { items: WorkItem[] }) {
  const [kind, setKind] = useState<WorkKind | null>(null)
  const kinds = WORK_KINDS.filter((k) => items.some((i) => i.kind === k))
  const shown = kind ? items.filter((i) => i.kind === kind) : items

  return (
    <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
      <div className="work-facet" role="group" aria-label="Filter by kind">
        <div className="work-facet__chips">
          <button type="button" className="work-chip" aria-pressed={kind === null} onClick={() => setKind(null)}>
            All <span className="work-chip__count">{items.length}</span>
          </button>
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              className="work-chip"
              aria-pressed={kind === k}
              onClick={() => setKind(kind === k ? null : k)}
            >
              {k} <span className="work-chip__count">{items.filter((i) => i.kind === k).length}</span>
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length === items.length ? `Showing all ${items.length}` : `Showing ${shown.length} of ${items.length}`}
      </p>
      <div className="work-grid" style={{ marginTop: "20px" }}>
        {shown.map((it) => (
          <ShowcaseCard key={it.name} item={it} hideStatus />
        ))}
      </div>
    </div>
  )
}
