import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { ReasoningSummary } from "@kumi/ui/reasoning-summary"

const STEPS = [
  { label: "Analyzed the workspace", duration: "0.6s" },
  { label: "Identified 8 affected files", duration: "1.1s" },
  { label: "Planned the consolidation", duration: "0.9s" },
  { label: "Checked token usage", duration: "0.6s" },
]

export default function ReasoningSummaryDemo() {
  const [visible, setVisible] = React.useState(1)
  const [open, setOpen] = React.useState(true)
  const thinking = visible < STEPS.length

  React.useEffect(() => {
    if (!thinking) return
    const timer = window.setTimeout(
      () => setVisible((value) => Math.min(STEPS.length, value + 1)),
      1000
    )
    return () => window.clearTimeout(timer)
  }, [visible, thinking])

  React.useEffect(() => {
    if (thinking) return
    const timer = window.setTimeout(() => setOpen(false), 1400)
    return () => window.clearTimeout(timer)
  }, [thinking])

  const steps = STEPS.slice(0, visible).map((step, index) => ({
    ...step,
    status:
      index === visible - 1 && thinking
        ? ("active" as const)
        : ("done" as const),
  }))

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <ReasoningSummary
        steps={steps}
        status={thinking ? "thinking" : "complete"}
        totalDuration={thinking ? undefined : "3.2s"}
        open={open}
        onOpenChange={setOpen}
        className="max-w-full"
      />
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {thinking ? `step ${visible}/${STEPS.length}` : "collapsed after 1.4s"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setVisible(1)
            setOpen(true)
          }}
          className="gap-1.5 text-muted-foreground"
        >
          <ArrowClockwise size={14} weight="light" />
          Replay
        </Button>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Click the header to collapse mid-run — the panel animates its height on
        an eased tween.
      </p>
    </div>
  )
}
