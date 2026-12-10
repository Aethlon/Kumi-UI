import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SubagentCard } from "@kumi/ui/subagent-card"

export default function SubagentCardExample() {
  const [progress, setProgress] = React.useState(35)
  const [stopped, setStopped] = React.useState(false)
  const [opened, setOpened] = React.useState(false)
  const status = stopped ? "paused" : progress >= 100 ? "done" : "running"

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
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
      </p>
    </div>
  )
}
