import * as React from "react"

import { PhaseBar } from "@kumi/ui/phase-bar"
import type { PhaseItem } from "@kumi/ui/phase-bar"

const LABELS = ["Discover", "Design", "Build", "Launch"] as const
const DETAILS: Record<(typeof LABELS)[number], string> = {
  Discover: "Research, interviews and scope sign-off.",
  Design: "Flows, hi-fi mockups and design review.",
  Build: "Implementation, QA passes and hardening.",
  Launch: "Rollout, announcement and launch review.",
}

function phasesFor(currentIndex: number, currentProgress: number): PhaseItem[] {
  return LABELS.map((label, index) => ({
    id: label.toLowerCase(),
    label,
    detail: DETAILS[label],
    status: index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming",
    progress: index < currentIndex ? 100 : index === currentIndex ? currentProgress : 0,
  }))
}

function PhaseBarExample() {
  const [currentIndex, setCurrentIndex] = React.useState(1)
  const [currentProgress, setCurrentProgress] = React.useState(40)
  const done = currentIndex >= LABELS.length - 1 && currentProgress >= 100

  const advance = () => {
    if (done) {
      setCurrentIndex(0)
      setCurrentProgress(0)
      return
    }
    if (currentProgress >= 75) {
      setCurrentIndex((index) => Math.min(index + 1, LABELS.length - 1))
      setCurrentProgress(0)
    } else {
      setCurrentProgress((p) => p + 25)
    }
  }

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <PhaseBar label="Redesign project" phases={phasesFor(currentIndex, currentProgress)} />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={advance}
          className="rounded-lg border border-border/35 bg-foreground px-3 py-1.5 text-xs font-normal text-background transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-foreground/85 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {done ? "Restart project" : "Advance phase"}
        </button>
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {done
            ? "All phases complete"
            : `${LABELS[currentIndex]} at ${currentProgress}%`}
        </span>
      </div>
    </div>
  )
}

export { PhaseBarExample }
export default PhaseBarExample
