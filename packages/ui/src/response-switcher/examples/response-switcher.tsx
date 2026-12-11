import * as React from "react"

import { ResponseSwitcher } from "@kumi/ui/response-switcher"

const RESPONSES = [
  "First attempt: rewrote the settings layout from scratch.",
  "Second attempt: consolidated existing panels into one shell.",
  "Third attempt: kept the layout, swapped in the new tokens only.",
]

export default function ResponseSwitcherDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  // Calm autoplay: cycle the response every 2.6s. Pauses on hover/focus,
  // hands over permanently on the first pointer interaction, and stays on
  // the first response under prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(
      () => setIndex((value) => (value + 1) % RESPONSES.length),
      2600
    )
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, index])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="grid w-full min-w-0 max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <p
        key={index}
        aria-live="polite"
        className="s02-reveal min-h-12 text-sm font-normal text-foreground"
      >
        {RESPONSES[index]}
      </p>
      <ResponseSwitcher
        count={RESPONSES.length}
        index={index}
        onIndexChange={setIndex}
      />
    </div>
  )
}
