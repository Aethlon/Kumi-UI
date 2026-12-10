import * as React from "react"

import { PromptComposer } from "@kumi/ui/prompt-composer"
import { PromptHistory } from "@kumi/ui/prompt-history"

const HISTORY = [
  { id: "1", text: "Summarize the relay logs from this morning", time: "09:12" },
  { id: "2", text: "Draft a handoff note for the on-call rotation", time: "08:47" },
  { id: "3", text: "Compare the last two eval runs and flag regressions", time: "YDAY" },
  { id: "4", text: "Write up the incident timeline for INC-204", time: "MON" },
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

/* Living example: the composer cycles through the entries a history pick
   would insert, every 2.8s. Pauses on hover/focus, hands over for good on
   interaction, and stays static under reduced motion. */
export default function PromptHistoryDemo() {
  const [text, setText] = React.useState(HISTORY[0].text)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % HISTORY.length
      setText(HISTORY[stepRef.current].text)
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
      className="flex w-full max-w-lg flex-col gap-2"
    >
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Message the agent…"
        leftActions={<PromptHistory items={HISTORY} onSelect={setText} />}
      />
      <p
        aria-live="polite"
        className="flex items-center gap-1.5 px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
        history pick · open the clock to reuse
      </p>
    </div>
  )
}
