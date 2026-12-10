import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SpawnButton, type SpawnButtonState } from "@kumi/ui/spawn-button"

export default function SpawnButtonExample() {
  const [state, setState] = React.useState<SpawnButtonState>("idle")
  const [count, setCount] = React.useState(0)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const spawn = () => {
    setState("spawning")
    timer.current = setTimeout(() => {
      setState("spawned")
      setCount((value) => value + 1)
    }, 900)
  }

  return (
    <div className="flex flex-col items-start gap-3">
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
        SUBAGENTS / {count} SPAWNED · STATE {state.toUpperCase()}
      </p>
    </div>
  )
}
