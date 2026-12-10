import { useState } from "react"

import { CiStatus, type CiStatusValue } from "@kumi/ui/ci-status"

const OPTIONS: { value: CiStatusValue; label: string }[] = [
  { value: "running", label: "Running" },
  { value: "success", label: "Passed" },
  { value: "failure", label: "Failed" },
  { value: "queued", label: "Queued" },
]

export function CiStatusExample() {
  const [status, setStatus] = useState<CiStatusValue>("running")
  return (
    <div className="grid w-full max-w-md gap-4">
      <CiStatus
        pipeline="Build & test"
        status={status}
        branch="feat/bundle-budget"
        commit="a3f9c21"
        durationLabel={status === "running" ? "1m 48s" : "4m 12s"}
        href="#ci-run-4821"
      />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pipeline status">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={status === option.value}
            onClick={() => setStatus(option.value)}
            className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
          >
            {option.label}
          </button>
        ))}
      </div>
      <CiStatus pipeline="Deploy preview" status="queued" branch="main" commit="91bd404" />
    </div>
  )
}

export default CiStatusExample
