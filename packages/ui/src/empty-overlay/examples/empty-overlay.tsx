"use client"

import * as React from "react"

import { Button } from "@kumi/ui/button"
import { EmptyOverlay } from "@kumi/ui/empty-overlay"

export function EmptyOverlayExample() {
  const [created, setCreated] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative flex min-h-64 items-start overflow-hidden rounded-2xl border border-border/35 bg-background/85 p-4">
        <div aria-hidden className="flex w-full flex-col gap-2 opacity-40">
          <div className="h-3 w-2/5 rounded-full bg-muted" />
          <div className="h-3 w-3/5 rounded-full bg-muted" />
          <div className="h-3 w-1/3 rounded-full bg-muted" />
        </div>
        <EmptyOverlay
          open={!created}
          title="No runs yet"
          description="This lane is empty. Start the first run to see telemetry stream in."
          actionLabel="Create run"
          onAction={() => setCreated(true)}
        />
        {created ? (
          <div className="absolute inset-x-4 top-16 flex flex-col gap-2">
            <div className="flex items-center justify-between rounded-lg border border-border/35 bg-card px-3 py-2">
              <p className="text-sm font-normal text-foreground">Nightly sweep</p>
              <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
                run #A014
              </p>
            </div>
            <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
              overlay dismissed · item created
            </p>
          </div>
        ) : null}
      </div>
      <Button
        variant="outline"
        size="sm"
        disabled={!created}
        className="self-start"
        onClick={() => setCreated(false)}
      >
        Reset demo
      </Button>
    </div>
  )
}

export default EmptyOverlayExample
