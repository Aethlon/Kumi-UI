import * as React from "react"

import { ReadReceipts, type ReadReceiptStatus } from "@kumi/ui/read-receipts"

interface Phase {
  status: ReadReceiptStatus
  time: string
  seenBy?: string[]
}

// Deterministic delivery walk: sent, delivered, seen by two people, then
// seen by four (the avatar stack overflows to a +n count).
const PHASES: Phase[] = [
  { status: "sent", time: "14:02" },
  { status: "delivered", time: "14:04" },
  { status: "seen", time: "14:06", seenBy: ["Maya Chen", "Jon Park"] },
  {
    status: "seen",
    time: "14:07",
    seenBy: ["Maya Chen", "Jon Park", "Ana Ruiz", "Sam Lee"],
  },
]

export default function ReadReceiptsDemo() {
  const [step, setStep] = React.useState(2)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const phase = PHASES[step % PHASES.length]

  // Calm autoplay: advance the delivery state every 2.6s. Pauses on
  // hover/focus, hands over permanently on the first pointer interaction,
  // and stays on the representative "seen" state under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(
      () => setStep((value) => value + 1),
      2600
    )
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full max-w-sm flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <div className="flex items-end justify-between gap-4">
        <p className="text-sm font-normal text-foreground">
          Sending the revised brief now.
        </p>
        <ReadReceipts
          status={phase.status}
          time={phase.time}
          seenBy={phase.seenBy}
          className="shrink-0"
        />
      </div>
    </div>
  )
}
