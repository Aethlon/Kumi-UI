import * as React from "react"

import { Button } from "@kumi/ui/button"
import { EphemeralMessage } from "@kumi/ui/ephemeral-message"

export default function EphemeralMessageDemo() {
  const [round, setRound] = React.useState(0)
  const [expired, setExpired] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  // Calm autoplay: after the note expires, show it again after a short gap.
  // Hover/focus pauses the cycle (the note itself also pauses its countdown
  // while held or hovered); the first pointer interaction hands over for
  // good; reduced motion shows one static pass only.
  React.useEffect(() => {
    if (!expired || paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      setExpired(false)
      setRound((value) => value + 1)
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [expired, paused, stopped, reduced])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <p className="text-sm font-normal text-foreground">
        The deploy finished and the preview is live.
      </p>
      <EphemeralMessage key={round} durationMs={4000} onExpire={() => setExpired(true)}>
        Link copied — preview-kumi.app/ship-24
      </EphemeralMessage>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setStopped(true)
          setExpired(false)
          setRound((value) => value + 1)
        }}
        className="w-fit"
      >
        Show again
      </Button>
      <p className="text-xs font-normal text-muted-foreground">
        Hold the note to pause it; drag sideways past the threshold to dismiss
        early. Below the threshold it snaps back.
      </p>
    </div>
  )
}
