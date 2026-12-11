import * as React from "react"

import { ScrollToBottomButton } from "@kumi/ui/scroll-to-bottom-button"

// Deterministic phases: unread waits below, one more message arrives, then
// the reader jumps to the bottom and the button exits.
const PHASES = [
  { unread: 3, atBottom: false },
  { unread: 4, atBottom: false },
  { unread: 0, atBottom: true },
] as const

export function ScrollToBottomButtonExample() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [jumped, setJumped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const phase = PHASES[step % PHASES.length]
  const atBottom = jumped || phase.atBottom
  const unread = atBottom ? 0 : phase.unread

  // Calm autoplay: advance the phase every 2.6s. Pauses on hover/focus,
  // hands over permanently on the first pointer/click interaction, and
  // stays on the waiting state under prefers-reduced-motion.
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
      className="flex w-full max-w-xl flex-col items-end gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <div className="flex w-full flex-col gap-2 rounded-2xl border border-border/35 bg-background/85 p-4">
        <p className="text-sm font-normal text-foreground">Priya: Backfill finished in EU.</p>
        <p className="text-sm font-normal text-muted-foreground">
          You are reading history — new messages are arriving below.
        </p>
        {atBottom ? (
          <p aria-live="polite" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">AT BOTTOM · 0 UNREAD</p>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <ScrollToBottomButton
          visible={!atBottom}
          unreadCount={unread}
          onScrollToBottom={() => setJumped(true)}
        />
      </div>
    </div>
  )
}

export default ScrollToBottomButtonExample
