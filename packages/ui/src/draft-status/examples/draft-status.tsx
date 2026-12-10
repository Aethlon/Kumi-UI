import * as React from "react"

import { DraftStatus, type DraftStatusState } from "@kumi/ui/draft-status"

const SEQUENCE: DraftStatusState[] = ["idle", "saving", "saved", "saving", "error"]

export default function DraftStatusDemo() {
  const [state, setState] = React.useState<DraftStatusState>("idle")
  const [savedAt, setSavedAt] = React.useState<string | undefined>(undefined)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stepRef = React.useRef(0)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const advance = React.useCallback(() => {
    stepRef.current = (stepRef.current + 1) % SEQUENCE.length
    const next = SEQUENCE[stepRef.current]
    setState(next)
    setSavedAt(next === "saved" ? "09:41:12" : undefined)
  }, [])

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(advance, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handed, reduced, advance])

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
    >
      <div className="flex flex-wrap items-center gap-3">
        <DraftStatus
          state={state}
          savedAt={savedAt}
          onSave={() => {
            setHanded(true)
            advance()
          }}
          onRetry={() => {
            setHanded(true)
            advance()
          }}
        />
        <span className="font-dotmatrix text-xs text-muted-foreground">{state}</span>
      </div>
      <p className="text-xs font-normal text-muted-foreground">Timers live in this example only; the component is purely presentational.</p>
    </div>
  )
}
