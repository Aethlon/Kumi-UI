import * as React from "react"

import { SwarmGrid } from "@kumi/ui/swarm-grid"

const NAMES = ["Researcher", "Scribe", "Scout", "Archivist"]

export default function SwarmGridDemo() {
  const [selected, setSelected] = React.useState(NAMES[0])
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setSelected((current) => {
        const index = NAMES.indexOf(current)
        return NAMES[(index + 1) % NAMES.length] ?? current
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="flex w-full max-w-lg flex-col gap-3"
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
      <SwarmGrid selectedName={selected} onSelect={(agent) => setSelected(agent.name)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        <span>SELECTED / {selected.toUpperCase()}</span>
        <span> · {auto ? "AUTO" : "MANUAL"}</span>
      </p>
    </div>
  )
}
