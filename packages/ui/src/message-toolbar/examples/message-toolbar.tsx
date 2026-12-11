import * as React from "react"

import { MessageToolbar } from "@kumi/ui/message-toolbar"

const TEXT = "The audit trail is attached to the run."

const SEQUENCE = ["Reply", "Copy", "React", "Forward"]

export function MessageToolbarExample() {
  const [status, setStatus] = React.useState("Pick an action")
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

  // Calm autoplay: cycle the actions every 2.6s so the drawn copy check
  // appears on its own. Pauses on hover/focus, hands over permanently on
  // first pointer interaction, never runs under reduced motion.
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
      data-autoplay={stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="overflow-hidden rounded-2xl border border-border/35 shadow-[var(--shadow-surface)]">
        <div className="bg-card px-3.5 py-3">
          <p className="text-sm font-normal text-foreground">{TEXT}</p>
        </div>
        <MessageToolbar
          label="Run 42"
          copyText={TEXT}
          onReply={() => setStatus("Replying to the run note")}
          onCopy={() => setStatus("Copied the run note")}
          onReact={() => setStatus("React opened for the run note")}
          onForward={() => setStatus("Forwarded the run note")}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
    </div>
  )
}

export default MessageToolbarExample
