"use client"

import { useState } from "react"

/** A prompt to copy into ChatGPT (/canvas). Words in [brackets] are for the reader to replace. */
export function CopyPrompt({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("copied")
    } catch {
      setState("failed")
    }
    setTimeout(() => setState("idle"), 2500)
  }
  return (
    <div className="cg-prompt">
      <p>{text.split(/(\[[^\]]+\])/).map((part, i) => (part.startsWith("[") ? <strong key={i}>{part}</strong> : part))}</p>
      <button type="button" onClick={copy}>
        <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select the text to copy" : "Copy prompt"}</span>
      </button>
    </div>
  )
}
