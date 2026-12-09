"use client"

/** "Print this page" for the competition one-pagers. Hidden in print itself. */
export function PrintLink() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print link-draw"
      style={{ background: "none", border: 0, padding: 0, cursor: "pointer", fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--royal)", marginTop: "14px" }}
    >
      Print this page or save it as a PDF
    </button>
  )
}
