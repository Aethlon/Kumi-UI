import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SpawnButton, type SpawnButtonState } from "@kumi/ui/spawn-button"

export default function SpawnButtonExample() {
  const [state, setState] = React.useState<SpawnButtonState>("idle")
  const [count, setCount] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const interval = window.setInterval(() => {
      if (paused.current) return
      setState("spawning")
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        setState("spawned")
        setCount((value) => value + 1)
      }, 900)
    }, 2600)
    return () => window.clearInterval(interval)
  }, [auto])

  const spawn = () => {
    setState("spawning")
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setState("spawned")
      setCount((value) => value + 1)
    }, 900)
  }

  return (
    <div
      className="flex flex-col items-start gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SpawnButton state={state} label="Spawn Builder" onSpawn={spawn} />
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={state === "spawning"}
          onClick={() => setState("idle")}
        >
          Reset
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SUBAGENTS / {count} SPAWNED · STATE {state.toUpperCase()} · {auto ? "AUTO" : "MANUAL"}
      </p>
    </div>
  )
}
