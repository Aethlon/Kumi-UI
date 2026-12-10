import * as React from "react"

import { Button } from "@kumi/ui/button"

import { UploadProgress } from "@kumi/ui/upload-progress"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function UploadProgressExample() {
  const [value, setValue] = React.useState(() => (prefersReducedMotion() ? 42 : 0))
  const [cancelled, setCancelled] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (cancelled || paused || value >= 100 || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setValue((current) => Math.min(100, current + 4))
    }, 140)
    return () => window.clearInterval(timer)
  }, [cancelled, value, paused])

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
    >
      <UploadProgress
        value={value}
        title="Uploading release assets"
        description={cancelled ? "Upload stopped by you." : "3 of 5 files · release-assets.zip"}
        status={cancelled ? "paused" : undefined}
        onCancel={
          cancelled || done
            ? undefined
            : () => setCancelled(true)
        }
      >
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {done ? "DONE · 48.2 MB" : cancelled ? "PAUSED AT " + String(value) + "%" : "12.4 MB/S · ETA 8S"}
        </span>
      </UploadProgress>
      {(cancelled || done) && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="min-h-11 w-fit sm:min-h-8"
          onClick={() => {
            setValue(0)
            setCancelled(false)
          }}
        >
          Upload again
        </Button>
      )}
    </div>
  )
}

export default UploadProgressExample
