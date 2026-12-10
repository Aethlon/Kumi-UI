import * as React from "react"

import { AutosaveStatus, type AutosaveStatusState } from "@kumi/ui/autosave-status"
import { Input } from "@kumi/ui/input"

const STAMPS = ["09:41:07", "09:41:35", "09:42:03", "09:42:31"]
const CYCLE: AutosaveStatusState[] = ["idle", "dirty", "saving", "saved"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function AutosaveStatusDemo() {
  const [text, setText] = React.useState("Quarterly summary draft")
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [manual, setManual] = React.useState<AutosaveStatusState | null>(null)
  const [savedAt, setSavedAt] = React.useState<string | undefined>(STAMPS[3])
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const state = manual ?? CYCLE[step % CYCLE.length]

  React.useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  React.useEffect(() => {
    if (paused || stopped || manual || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setStep((current) => {
        const next = current + 1
        if (CYCLE[next % CYCLE.length] === "saved") {
          setSavedAt(STAMPS[Math.floor(next / CYCLE.length) % STAMPS.length])
        }
        return next
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped, manual])

  function queueSave() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setManual("dirty")
    timerRef.current = setTimeout(() => {
      setManual("saving")
      timerRef.current = setTimeout(() => {
        const now = new Date()
        const pad = (n: number) => String(n).padStart(2, "0")
        setSavedAt(`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`)
        setManual("saved")
      }, 600)
    }, 800)
  }

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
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
          className="min-h-11 sm:min-h-9"
        />
      </div>
      <AutosaveStatus
        state={state}
        savedAt={savedAt}
        intervalLabel="every 30s"
        onRetry={state === "error" ? queueSave : undefined}
      />
      <p className="text-xs font-normal text-muted-foreground">
        The readout cycles idle → unsaved → saving → saved; type and it hands over to your edits.
      </p>
    </div>
  )
}
