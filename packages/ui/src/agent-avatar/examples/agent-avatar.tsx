import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentAvatar, type AgentAvatarStatus } from "@kumi/ui/agent-avatar"

const CYCLE: AgentAvatarStatus[] = ["running", "online", "busy", "idle", "offline", "error"]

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

export default function AgentAvatarExample() {
  const [index, setIndex] = React.useState(0)
  const [sigil, setSigil] = React.useState(true)
  const status = CYCLE[index % CYCLE.length]
  const loop = useLivingLoop(() => setIndex((current) => (current + 1) % CYCLE.length))

  return (
    <div {...loop} className="flex w-full max-w-md flex-col items-start gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <AgentAvatar name="Atlas" size="xs" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Atlas" size="sm" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Atlas" size="md" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Atlas" size="lg" status={status} sigil={sigil} active={status === "running"} />
        <AgentAvatar name="Beacon" size="xl" status="online" sigil={sigil} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setIndex((current) => (current + 1) % CYCLE.length)}
        >
          Cycle status
        </Button>
        <Button
          type="button"
          size="sm"
          variant={sigil ? "default" : "secondary"}
          aria-pressed={sigil}
          className="min-h-9 sm:min-h-7"
          onClick={() => setSigil((current) => !current)}
        >
          Sigil
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {status}
        </span>
      </div>
    </div>
  )
}
