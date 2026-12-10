"use client"

import * as React from "react"

import { Button } from "@kumi/ui/button"
import { BlockingOverlay } from "@kumi/ui/blocking-overlay"

export function BlockingOverlayExample() {
  const [open, setOpen] = React.useState(true)
  const [note, setNote] = React.useState("Runner unreachable — lane paused.")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative flex min-h-64 items-start overflow-hidden rounded-2xl border border-border/35 bg-background/85 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-normal text-foreground">Runs lane</p>
          <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
            runner · offline 00:42
          </p>
        </div>
        <BlockingOverlay
          variant="warning"
          open={open}
          title="Runner unreachable"
          description="New runs pause until the runner reconnects. Queued work is preserved."
          actionLabel="Retry connection"
          secondaryLabel="Open runbook"
          onAction={() => {
            setOpen(false)
            setNote("Reconnected — lane resumed.")
          }}
          onSecondary={() => setNote("Runbook opened in the docs lane.")}
        />
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={open}
          onClick={() => {
            setOpen(true)
            setNote("Runner unreachable — lane paused.")
          }}
        >
          Show blocker
        </Button>
        <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
      </div>
    </div>
  )
}

export default BlockingOverlayExample
