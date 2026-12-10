import * as React from "react"

import { PrStatus, type PrStatusCheck } from "@kumi/ui/pr-status"

const INITIAL: PrStatusCheck[] = [
  { id: "ci", name: "CI / vitest", state: "pass", duration: "2m 14s" },
  { id: "lint", name: "Lint (oxlint)", state: "fail", duration: "38s", detail: "2 errors in patch-view.tsx" },
  { id: "types", name: "Typecheck", state: "running", duration: "…" },
  { id: "e2e", name: "E2E smoke", state: "pending" },
]

export default function PrStatusDemo() {
  const [checks, setChecks] = React.useState<PrStatusCheck[]>(INITIAL)
  const [note, setNote] = React.useState("Checks for #248")

  function rerun() {
    setNote("Re-running failed and pending checks")
    setChecks((prev) =>
      prev.map((c) =>
        c.state === "fail" || c.state === "pending"
          ? { ...c, state: "running", detail: undefined, duration: "…" }
          : c,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <PrStatus checks={checks} onRerun={rerun} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
