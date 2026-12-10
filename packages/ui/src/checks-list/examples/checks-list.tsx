import { useState } from "react"

import { ChecksList, type CheckItem } from "@kumi/ui/checks-list"

const INITIAL: CheckItem[] = [
  { id: "build", label: "Build", status: "success", durationLabel: "2m 03s", href: "#check-build" },
  { id: "unit", label: "Unit tests", status: "success", durationLabel: "1m 44s", href: "#check-unit" },
  { id: "lint", label: "Lint", status: "running", durationLabel: "0m 31s" },
  { id: "e2e", label: "E2E smoke", status: "pending" },
]

export function ChecksListExample() {
  const [checks, setChecks] = useState(INITIAL)
  const allDone = checks.every((check) => check.status === "success")
  return (
    <div className="grid w-full max-w-md gap-4">
      <ChecksList checks={checks} />
      <button
        type="button"
        aria-pressed={allDone}
        onClick={() =>
          setChecks(INITIAL.map((check) => ({ ...check, status: "success" as const })))
        }
        className="inline-flex h-8 w-fit items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
      >
        {allDone ? "All checks passed" : "Finish running checks"}
      </button>
      <ChecksList title="Required checks" checks={[]} />
    </div>
  )
}

export default ChecksListExample
