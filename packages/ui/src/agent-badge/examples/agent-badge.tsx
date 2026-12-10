import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentBadge, type AgentBadgeStatus, type AgentBadgeTone } from "@kumi/ui/agent-badge"

const STATUSES: AgentBadgeStatus[] = ["running", "online", "idle", "complete", "error"]
const TONES: AgentBadgeTone[] = ["neutral", "brand", "violet", "cyan", "orange", "emerald"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentBadgeExample() {
  const [statusIndex, setStatusIndex] = React.useState(0)
  const [toneIndex, setToneIndex] = React.useState(1)
  const status = STATUSES[statusIndex % STATUSES.length]
  const tone = TONES[toneIndex % TONES.length]
  const loop = useLivingLoop(() => setStatusIndex((current) => (current + 1) % STATUSES.length))

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <AgentBadge status={status} />
        <AgentBadge model="ATLAS-2" tone={tone} />
        <AgentBadge label="REVIEWER" tone="sky" size="sm" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setStatusIndex((current) => (current + 1) % STATUSES.length)}
        >
          Cycle status
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setToneIndex((current) => (current + 1) % TONES.length)}
        >
          Cycle model tone
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {status} / {tone}
        </span>
      </div>
    </div>
  )
}
