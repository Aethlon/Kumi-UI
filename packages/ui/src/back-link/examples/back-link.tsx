import * as React from "react"

import { BackLink } from "@kumi/ui/back-link"

const TARGETS = ["Back", "All relays", "Previous run"] as const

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

export default function BackLinkExample() {
  const [index, setIndex] = React.useState(0)
  const [message, setMessage] = React.useState("")
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % TARGETS.length))
  const target = TARGETS[index]

  return (
    <div {...loop.loopProps} className="flex flex-col items-start gap-4">
      <BackLink
        onClick={() => {
          loop.handOver()
          setMessage(`RETURNED TO ${target.toUpperCase()}`)
        }}
      >
        {target}
      </BackLink>
      <div className="flex items-center gap-4">
        <BackLink href="#/overview">Overview</BackLink>
        <BackLink disabled>Disabled</BackLink>
      </div>
      <p role="status" className="font-dotmatrix text-xs text-muted-foreground">
        {message || `TARGET / ${target.toUpperCase()}`}
      </p>
    </div>
  )
}

export { BackLinkExample }
