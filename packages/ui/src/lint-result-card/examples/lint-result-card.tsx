import * as React from "react"

import { LintResultCard, type LintResultCardFinding } from "@kumi/ui/lint-result-card"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const FINDINGS: LintResultCardFinding[] = [
  {
    id: "f1",
    rule: "no-unused-vars",
    message: "'theme' is defined but never used",
    severity: "error",
    file: "packages/ui/src/patch-view/patch-view.tsx",
    line: 12,
    column: 9,
  },
  {
    id: "f2",
    rule: "prefer-const",
    message: "Prefer const over let for 'lines'",
    severity: "warning",
    file: "packages/ui/src/diff-viewer-pro/diff-viewer-pro.tsx",
    line: 31,
    column: 3,
  },
  {
    id: "f3",
    rule: "import-order",
    message: "Imports should be grouped by source",
    severity: "info",
    file: "packages/ui/src/pr-card/pr-card.tsx",
    line: 1,
    column: 1,
  },
]

export default function LintResultCardDemo() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const programmatic = React.useRef(false)
  const [note, setNote] = React.useState("Select a finding")
  const loop = useLivingLoop(() => {
    const rows = [...(hostRef.current?.querySelectorAll<HTMLButtonElement>("button[aria-pressed]") ?? [])]
    if (rows.length === 0) return
    const next = rows.find((row) => row.getAttribute("aria-pressed") === "false") ?? rows[0]
    programmatic.current = true
    next?.click()
    programmatic.current = false
  })

  return (
    <div
      ref={hostRef}
      className="flex w-full max-w-md flex-col gap-3"
      {...loop.pauseProps}
      onClick={() => {
        if (!programmatic.current) loop.engage()
      }}
      onKeyDown={loop.engage}
    >
      <LintResultCard
        findings={FINDINGS}
        onFindingSelect={(finding) => {
          setNote(`${finding.severity} · ${finding.rule} · ${finding.file}:${finding.line}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
