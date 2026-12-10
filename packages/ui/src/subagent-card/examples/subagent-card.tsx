import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SubagentCard } from "@kumi/ui/subagent-card"

export default function SubagentCardExample() {
  const [progress, setProgress] = React.useState(35)
  const [stopped, setStopped] = React.useState(false)
  const [opened, setOpened] = React.useState(false)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)
  const status = stopped ? "paused" : progress >= 100 ? "done" : "running"

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setStopped(false)
      setProgress((value) => (value >= 100 ? 35 : Math.min(100, value + 25)))
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="flex w-full max-w-sm flex-col gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SubagentCard
        name="Builder"
        task="Rewrite the settings panels"
        status={status}
        progress={progress}
        runId="A101"
        elapsed="04:10"
        parentName="Orchestrator"
        onOpen={() => setOpened(true)}
        onStop={() => setStopped(true)}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={stopped || progress >= 100}
          onClick={() => setProgress((value) => Math.min(100, value + 25))}
        >
          Advance task
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setStopped(false)
            setOpened(false)
          }}
        >
          Reset
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {opened ? "RUN #A101 OPENED · " : ""}
        {stopped ? "PAUSED BY OPERATOR" : progress >= 100 ? "TASK COMPLETE" : `PROGRESS / ${progress}%`}
        {" · "}
        {auto ? "AUTO" : "MANUAL"}
      </p>
    </div>
  )
}
