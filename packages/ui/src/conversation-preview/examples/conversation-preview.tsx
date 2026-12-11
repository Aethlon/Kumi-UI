import * as React from "react"

import { ConversationPreview } from "@kumi/ui/conversation-preview"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const UNREAD_PHASES = [4, 2, 0] as const

export default function ConversationPreviewExample() {
  const [phase, setPhase] = React.useState(0)
  const unread = UNREAD_PHASES[phase]
  const opened = unread === 0
  const loop = useLivingLoop(() =>
    setPhase((value) => (value + 1) % UNREAD_PHASES.length),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-2">
      <ConversationPreview
        title="Launch room"
        lastSender="Mira"
        time="09:12"
        participantCount={6}
        preview="Final draft is ready — shipping at noon unless anyone objects."
        unreadCount={unread}
        onSelect={() => {
          loop.handOver()
          setPhase(UNREAD_PHASES.length - 1)
        }}
      />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        {opened ? "opened · unread 00" : `unread ${String(unread).padStart(2, "0")}`}
      </span>
    </div>
  )
}
