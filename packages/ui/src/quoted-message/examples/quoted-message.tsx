import * as React from "react"

import { QuotedMessage } from "@kumi/ui/quoted-message"

export default function QuotedMessageExample() {
  const [jumps, setJumps] = React.useState(0)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  // Calm autoplay: count a jump every 2.6s (same handler the button and
  // the quote-block long press call). Pauses on hover/focus, hands over
  // permanently on the first pointer/click interaction, and stays static
  // under prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setJumps((value) => value + 1), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <QuotedMessage sender="You" time="09:14" avatarLabel="YO" quotedAuthor="Mira" quotedTime="09:10"
        quotedText="The relay dropped the last packet, so the board is stale."
        onJump={() => setJumps((n) => n + 1)}>
        Re-sent it — the board should refresh in a second.
      </QuotedMessage>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">jumps: {String(jumps).padStart(2, "0")}</span>
    </div>
  )
}
