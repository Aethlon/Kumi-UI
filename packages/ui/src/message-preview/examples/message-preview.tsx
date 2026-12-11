import * as React from "react"

import { MessagePreview } from "@kumi/ui/message-preview"
import { cn } from "@kumi/utils"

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
    engaged,
    paused,
    reduced,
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

const STEPS = [
  { readState: "delivered", unread: 2 },
  { readState: "read", unread: 0 },
  { readState: "sent", unread: 2 },
] as const

export default function MessagePreviewExample() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  function advance() {
    indexRef.current = (indexRef.current + 1) % STEPS.length
    setStepIndex(indexRef.current)
  }
  const loop = useLivingLoop(advance)
  const step = STEPS[stepIndex]

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-2">
      <MessagePreview
        sender="Mira"
        preview="Final draft is in the shared folder."
        time="09:12"
        readState={step.readState}
        hasAttachment
        unreadCount={step.unread}
        onSelect={() => {
          loop.handOver()
          advance()
        }}
      />
      <span
        aria-live="polite"
        className="flex items-center gap-1.5 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground tabular-nums"
      >
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            step.readState === "read"
              ? "bg-rx-emerald"
              : step.readState === "delivered"
                ? "bg-rx-sky"
                : "bg-muted-foreground",
          )}
        />
        {step.readState} · unread {String(step.unread).padStart(2, "0")}
      </span>
    </div>
  )
}
