import * as React from "react"

import { UploadProgress } from "@kumi/ui/upload-progress"

const STAGES = [0, 25, 50, 75, 100] as const
/* 5 stages × 520ms = one calm, deterministic ~2.6s loop of the primary
   state change (the upload advancing to completion, then restarting). */
const STEP_MS = 520

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function UploadProgressExample() {
  const [stage, setStage] = React.useState(() => (prefersReducedMotion() ? 2 : 0))
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [cancelled, setCancelled] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || cancelled || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setStage((current) => (current + 1) % STAGES.length)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped, cancelled])

  const value = STAGES[stage] ?? 0
  const done = value >= 100

  return (
    <div
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <UploadProgress
        value={value}
        title="Uploading release assets"
        description={cancelled ? "Upload stopped by you." : "3 of 5 files · release-assets.zip"}
        status={cancelled ? "paused" : undefined}
        onCancel={
          cancelled || done
            ? undefined
            : () => {
                setCancelled(true)
                setStopped(true)
              }
        }
      >
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {done ? "DONE · 48.2 MB" : cancelled ? `PAUSED AT ${value}%` : "12.4 MB/S · ETA 8S"}
        </span>
      </UploadProgress>
      <p className="text-xs font-normal text-muted-foreground">
        The upload advances on its own; hovering pauses it and the first touch hands the demo over to you.
      </p>
    </div>
  )
}

export default UploadProgressExample
