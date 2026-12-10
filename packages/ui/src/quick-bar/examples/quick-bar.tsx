import * as React from "react"

import { QuickBar } from "@kumi/ui/quick-bar"

const DRAFTS = [
  "Summarize the relay logs",
  "Draft the handoff note",
  "Ship the fix once tests pass",
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the dock draft advances every 2.8s so the field and send
   state tween along. Pauses on hover/focus, hands over for good on
   interaction, and stays static under reduced motion. */
export function QuickBarExample() {
  const [log, setLog] = React.useState("Attach and mic included — try the docked variant below.")
  const [value, setValue] = React.useState("")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % DRAFTS.length
      setValue(DRAFTS[stepRef.current])
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  return (
    <div
      data-living={
        reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <QuickBar
        value={value}
        onChange={setValue}
        onSend={(sent) => setLog(`Sent from bar: “${sent}”.`)}
        onAttach={() => setLog("Attach pressed — parent opens the file picker.")}
        onMicToggle={(recording) => setLog(recording ? "Mic on." : "Mic off.")}
      />
      <QuickBar variant="docked" label="Docked message" placeholder="Docked at thread bottom…" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  )
}

export default QuickBarExample
