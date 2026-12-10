"use client"

import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SpotlightTour, type SpotlightTourStep } from "@kumi/ui/spotlight-tour"

const STEPS: SpotlightTourStep[] = [
  {
    title: "Find anything fast",
    description: "Search runs by name, id or agent from the lane header.",
    targetLabel: "search",
  },
  {
    title: "Approve with context",
    description: "Blocked runs carry their evidence into the approval card.",
    targetLabel: "approvals",
  },
  {
    title: "Ship when checks pass",
    description: "Deploy from the header once every gate is green.",
    targetLabel: "deploy",
  },
]

export function SpotlightTourExample() {
  const [open, setOpen] = React.useState(false)
  const [note, setNote] = React.useState("Tour not started.")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative flex min-h-56 items-start justify-between overflow-hidden rounded-2xl border border-border/35 bg-background/85 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-normal text-foreground">Runs lane</p>
          <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
            12 active · 02 waiting
          </p>
        </div>
        <Button
          size="sm"
          disabled={open}
          onClick={() => {
            setOpen(true)
            setNote("Tour running — try Next, a dot, or Escape.")
          }}
        >
          Start tour
        </Button>
        <SpotlightTour
          steps={STEPS}
          variant="brand"
          open={open}
          onOpenChange={setOpen}
          onComplete={() => setNote("Tour complete — 03 steps viewed.")}
          onSkip={() => setNote("Tour skipped.")}
        />
      </div>
      <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
    </div>
  )
}

export default SpotlightTourExample
