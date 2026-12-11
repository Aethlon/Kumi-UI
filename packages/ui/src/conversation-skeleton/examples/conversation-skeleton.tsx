import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ConversationSkeleton } from "@kumi/ui/conversation-skeleton"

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

export function ConversationSkeletonExample() {
  const [loaded, setLoaded] = React.useState(false)
  const loop = useLivingLoop(() => setLoaded((value) => !value))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      {loaded ? (
        <div
          key="loaded"
          className="flex flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)] motion-safe:s02-dialog-in"
        >
          <p className="max-w-[80%] rounded-2xl bg-muted/60 px-3.5 py-2.5 text-sm font-normal text-foreground">
            The thread is loaded and ready.
          </p>
          <p className="ml-auto max-w-[80%] rounded-2xl bg-muted/60 px-3.5 py-2.5 text-sm font-normal text-foreground">
            All set on my side.
          </p>
        </div>
      ) : (
        <ConversationSkeleton key="skeleton" messages={3} />
      )}
      <Button
        size="sm"
        variant="secondary"
        className="w-fit"
        onClick={() => {
          loop.handOver()
          setLoaded((value) => !value)
        }}
      >
        {loaded ? "Show skeleton thread" : "Show loaded thread"}
      </Button>
    </div>
  )
}

export default ConversationSkeletonExample
