import * as React from "react"

import { PromptActions } from "@kumi/ui/prompt-actions"
import { PromptField } from "@kumi/ui/prompt-field"

const DRAFTS = [
  "Summarize the relay logs",
  "Compare the last two eval runs",
  "Draft the handoff note",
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

/* Living example: a run starts and finishes every 2.8s so the send↔stop morph
   and the aria-busy state advance on their own. Pauses on hover/focus, hands
   over for good on interaction, and stays static under reduced motion. */
export default function PromptActionsDemo() {
  const [value, setValue] = React.useState("")
  const [log, setLog] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const timer = React.useRef<number | undefined>(undefined)
  const stepRef = React.useRef(0)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    []
  )

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const interval = window.setInterval(() => {
      stepRef.current += 1
      if (stepRef.current % 2 === 1) {
        setValue(DRAFTS[Math.floor(stepRef.current / 2) % DRAFTS.length])
        setStreaming(true)
        setLog((current) => [...current.slice(-2), "run started"])
      } else {
        setStreaming(false)
        setLog((current) => [...current.slice(-2), "run finished"])
      }
    }, 2800)
    return () => window.clearInterval(interval)
  }, [reduceMotion, paused, handedOver])

  function submit() {
    const text = value.trim()
    if (!text) return
    setLog((current) => [...current.slice(-2), "ran: " + text])
    setValue("")
    setStreaming(true)
    timer.current = window.setTimeout(() => setStreaming(false), 2200)
  }

  function stop() {
    if (timer.current) window.clearTimeout(timer.current)
    setStreaming(false)
    setLog((current) => [...current.slice(-2), "stopped"])
  }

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
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
    >
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <PromptField
          value={value}
          onValueChange={setValue}
          onSubmit={submit}
          streaming={streaming}
        />
        <PromptActions
          canSend={value.trim().length > 0}
          streaming={streaming}
          onSubmit={submit}
          onStop={stop}
          onAttach={() => setLog((current) => [...current.slice(-2), "attach tapped"])}
          className="px-1 pt-1"
        >
          <span className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
            {streaming ? "agent running" : "agent mode"}
          </span>
        </PromptActions>
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {log.length === 0 ? "send runs · stop interrupts" : log[log.length - 1]}
      </p>
    </div>
  )
}
