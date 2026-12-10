import * as React from "react"

import { MessageActionsBar } from "@kumi/ui/message-actions-bar"
import type { MessageFeedback } from "@kumi/ui/message-actions-bar"

const TEXT = "The migration finished with no conflicts."

const SEQUENCE = ["Reply", "Helpful", "Copy", "Helpful"]

export function MessageActionsBarExample() {
  const [status, setStatus] = React.useState("Hover or focus the message")
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const hostRef = React.useRef<HTMLDivElement>(null)

  // Calm autoplay: cycle reply/feedback/copy every 2.6s so the drawn copy
  // check and pressed states show themselves. Pauses on hover/focus, hands
  // over permanently on first pointer interaction, off under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const label = SEQUENCE[step % SEQUENCE.length]
      hostRef.current
        ?.querySelector<HTMLElement>(`[aria-label="${label}"]`)
        ?.click()
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      ref={hostRef}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="group/message flex flex-col gap-2">
        <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
          <p className="text-sm font-normal text-foreground">{TEXT}</p>
        </div>
        <MessageActionsBar
          text={TEXT}
          onReply={() => setStatus("Replying to this message")}
          onCopy={() => setStatus("Copied to clipboard")}
          onRegenerate={() => setStatus("Regenerating the reply")}
          onFeedback={(feedback: MessageFeedback) => setStatus(`Feedback: ${feedback ?? "cleared"}`)}
          onLongPress={() => setStatus("Bar pinned open (hold)")}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Hover or focus reveals the bar on desktop; holding it pins it open.
      </p>
    </div>
  )
}

export default MessageActionsBarExample
