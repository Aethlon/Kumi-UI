import * as React from "react"

import { MilestoneBar } from "@kumi/ui/milestone-bar"
import type { MilestoneItem } from "@kumi/ui/milestone-bar"

const MILESTONES: MilestoneItem[] = [
  { id: "kickoff", label: "Kickoff", date: "02 Jan", status: "complete", position: 0 },
  { id: "prototype", label: "Prototype", date: "06 Feb", status: "complete", position: 28 },
  { id: "beta", label: "Closed beta", date: "20 Mar", status: "current", position: 55 },
  { id: "launch", label: "Public launch", date: "02 May", status: "upcoming", position: 82 },
  { id: "review", label: "Launch review", date: "30 May", status: "upcoming", position: 100 },
]

function MilestoneBarExample() {
  const [showDates, setShowDates] = React.useState(true)
  const milestones = showDates
    ? MILESTONES
    : MILESTONES.map((milestone) => ({ ...milestone, date: undefined }))

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <MilestoneBar label="Product launch" milestones={milestones} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-pressed={showDates}
          onClick={() => setShowDates((s) => !s)}
          className="rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {showDates ? "Dates shown" : "Dates hidden"}
        </button>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          Select a diamond for detail
        </span>
      </div>
    </div>
  )
}

export { MilestoneBarExample }
export default MilestoneBarExample
