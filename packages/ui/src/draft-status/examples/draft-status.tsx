import * as React from "react"

import { DraftStatus, type DraftStatusState } from "@kumi/ui/draft-status"
import { Button } from "@kumi/ui/button"

function stamp(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

export default function DraftStatusDemo() {
  const [state, setState] = React.useState<DraftStatusState>("idle")
  const [savedAt, setSavedAt] = React.useState<string | undefined>(undefined)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  function save() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setState("saving")
    timerRef.current = setTimeout(() => {
      setSavedAt(stamp())
      setState("saved")
    }, 900)
  }
  function fail() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setState("saving")
    timerRef.current = setTimeout(() => setState("error"), 700)
  }
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <DraftStatus state={state} savedAt={savedAt} onSave={state === "idle" ? save : undefined} onRetry={state === "error" ? save : undefined} />
        <span className="font-dotmatrix text-xs text-muted-foreground">{state}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" disabled={state === "saving"} onClick={save}>
          Simulate save
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={state === "saving"} onClick={fail}>
          Simulate failure
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            if (timerRef.current) clearTimeout(timerRef.current)
            setState("idle")
            setSavedAt(undefined)
          }}
        >
          Back to idle
        </Button>
      </div>
      <p className="text-xs font-normal text-muted-foreground">Timers live in this example only; the component is purely presentational.</p>
    </div>
  )
}
