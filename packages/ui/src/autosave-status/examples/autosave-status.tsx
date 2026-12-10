import * as React from "react"

import { AutosaveStatus, type AutosaveStatusState } from "@kumi/ui/autosave-status"
import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"

function stamp(): string {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

export default function AutosaveStatusDemo() {
  const [text, setText] = React.useState("Quarterly summary draft")
  const [state, setState] = React.useState<AutosaveStatusState>("idle")
  const [savedAt, setSavedAt] = React.useState<string | undefined>(undefined)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  function queueSave() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setState("dirty")
    timerRef.current = setTimeout(() => {
      setState("saving")
      setSavedAt(stamp())
      timerRef.current = setTimeout(() => setState("saved"), 600)
    }, 800)
  }
  function failNext() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setState("saving")
    timerRef.current = setTimeout(() => setState("error"), 600)
  }
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="grid gap-1.5">
        <label htmlFor="autosave-demo-field" className="text-xs font-normal text-muted-foreground">
          Draft title
        </label>
        <Input
          id="autosave-demo-field"
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            queueSave()
          }}
        />
      </div>
      <AutosaveStatus state={state} savedAt={savedAt} intervalLabel="every 30s" onRetry={state === "error" ? queueSave : undefined} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={state === "offline"} onClick={() => setState(state === "offline" ? "idle" : "offline")}>
          {state === "offline" ? "Go online" : "Go offline"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={failNext}>
          Simulate failure
        </Button>
      </div>
      <p className="text-xs font-normal text-muted-foreground">Type to trigger the example timer; the component itself is presentational.</p>
    </div>
  )
}
