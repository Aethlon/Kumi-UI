import * as React from "react"

import { ErrorMessage } from "@kumi/ui/error-message"

export default function ErrorMessageExample() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [attempts, setAttempts] = React.useState(0)
  const recovered = attempts >= 2

  // Calm autoplay: the send fails, retries once, then lands — every 2.6s.
  // Pauses on hover/focus, hands over permanently on the first retry press,
  // and never runs under prefers-reduced-motion (static first attempt).
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      setAttempts((count) => (count >= 2 ? 0 : count + 1))
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, attempts])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {recovered ? (
        <p className="s02-pop-in rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground">
          Message sent on attempt {attempts}.
        </p>
      ) : (
        <ErrorMessage
          sender="You"
          time="08:43"
          avatarLabel="YO"
          title="Couldn't send"
          message={
            attempts === 0
              ? "The relay dropped the packet. Nothing was delivered."
              : "Still unreachable. One more try should clear it."
          }
          retryLabel={attempts === 0 ? "Retry" : "Retry again"}
          onRetry={() => {
            setStopped(true)
            setAttempts((count) => count + 1)
          }}
        />
      )}
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        attempts: {String(attempts).padStart(2, "0")}
      </span>
    </div>
  )
}
