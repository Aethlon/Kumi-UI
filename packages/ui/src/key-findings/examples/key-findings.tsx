import { useState } from "react"

import { KeyFindings } from "@kumi/ui/key-findings"
import { cn } from "@kumi/utils"

import type { KeyFinding, KeyFindingSeverity } from "../key-findings.types"

const FINDINGS: KeyFinding[] = [
  {
    id: "F-101",
    title: "Checkout conversion dropped 8% after the pricing change",
    detail: "The dip concentrates on mobile Safari sessions between 18:00 and 21:00.",
    severity: "critical",
    score: 92,
    source: "funnel · wk42",
  },
  {
    id: "F-102",
    title: "Two enterprise accounts are nearing their seat limit",
    detail: "Usage forecasts cross 95% of licensed seats within three weeks.",
    severity: "high",
    score: 78,
    source: "billing",
  },
  {
    id: "F-103",
    title: "Search latency improved after the index rebuild",
    detail: "p95 fell from 340ms to 210ms across all regions.",
    severity: "info",
    score: 64,
    source: "infra",
  },
  {
    id: "F-104",
    title: "Legacy webhook retries still use the old endpoint",
    severity: "medium",
    source: "platform",
  },
]

const FILTERS: Array<{ value: "all" | KeyFindingSeverity; label: string }> = [
  { value: "all", label: "All" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "info", label: "Info" },
]

export default function KeyFindingsDemo() {
  const [filter, setFilter] = useState<"all" | KeyFindingSeverity>("all")
  const visible =
    filter === "all" ? FINDINGS : FINDINGS.filter((finding) => finding.severity === filter)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter findings by severity">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className={cn(
              "rounded-md border border-border/35 px-2.5 py-1.5 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
              filter === item.value
                ? "bg-accent text-accent-foreground"
                : "bg-card text-muted-foreground hover:bg-accent/70 hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <KeyFindings
        findings={visible}
        description="Signals that need a decision this week."
        emptyMessage="No findings at this severity."
      />
    </div>
  )
}
