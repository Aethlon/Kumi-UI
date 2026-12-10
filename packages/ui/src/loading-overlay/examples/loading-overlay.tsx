"use client"

import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LoadingOverlay } from "@kumi/ui/loading-overlay"

export function LoadingOverlayExample() {
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    []
  )

  const simulate = () => {
    setLoading(true)
    timer.current = setTimeout(() => setLoading(false), 1800)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative flex min-h-56 items-start overflow-hidden rounded-2xl border border-border/35 bg-background/85 p-4">
        <div aria-hidden className="flex w-full flex-col gap-2.5">
          <div className="h-3 w-2/5 rounded-full bg-muted" />
          <div className="h-3 w-4/5 rounded-full bg-muted" />
          <div className="h-3 w-3/5 rounded-full bg-muted" />
          <div className="h-3 w-1/2 rounded-full bg-muted" />
        </div>
        <LoadingOverlay
          open={loading}
          label="Loading runs"
          description="Fetching the lane from the runner…"
        />
      </div>
      <div className="flex items-center gap-3">
        <Button size="sm" disabled={loading} onClick={simulate}>
          Simulate load
        </Button>
        <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
          {loading ? "status · busy" : "status · idle"}
        </p>
      </div>
    </div>
  )
}

export default LoadingOverlayExample
