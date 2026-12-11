import * as React from "react"

import { QuickReplies } from "@kumi/ui/quick-replies"
import type { QuickReplyItem } from "@kumi/ui/quick-replies"

/* Living preview: the next chip is tapped on a calm 2.6s beat so the pressed
   state and transcript grow on their own, pause on hover/focus, hand over
   permanently on first interaction, static under prefers-reduced-motion. */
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

const REPLIES = ["Yes, ship it", "Show the diff", { id: "later", label: "Hold off" }]

export function QuickRepliesExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [step, setStep] = React.useState(0)
  const hostRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => {
    const chips = hostRef.current?.querySelectorAll<HTMLElement>("[data-reply-id]")
    chips?.[step % REPLIES.length]?.click()
    setStep((value) => value + 1)
  })

  return (
    <div {...loop} ref={hostRef} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">The refactor is ready to land.</p>
      </div>
      <QuickReplies
        replies={REPLIES}
        onSelect={(reply: QuickReplyItem) =>
          setSent((previous) => [...previous.slice(-2), reply.label])
        }
      />
      {sent.length > 0 ? (
        <div className="flex flex-col gap-1" aria-live="polite">
          {sent.map((entry, index) => (
            <p key={index} className="text-sm font-normal text-muted-foreground">
              You: {entry}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default QuickRepliesExample
