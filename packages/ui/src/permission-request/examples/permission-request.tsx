import * as React from "react"

import { PermissionRequest } from "@kumi/ui/permission-request"

const REQUESTS = [
  {
    tool: "write_file",
    description: "The agent wants to edit src/settings.tsx (24 lines changed).",
  },
  {
    tool: "run_tests",
    description: "The agent wants to run the checkout suite (about 40 seconds).",
  },
  {
    tool: "git_push",
    description: "The agent wants to push the release branch to origin.",
  },
]

const LOOP_MS = 2800

/* Living demo loop: rotates the pending request every 2.8s. Hover/focus
   pauses it, any decision hands over for good, reduced motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function PermissionRequestDemo() {
  const [index, setIndex] = React.useState(0)
  const [decision, setDecision] = React.useState("none")
  const { handOver, pauseProps } = useLivingLoop(() =>
    setIndex((value) => (value + 1) % REQUESTS.length),
  )
  const request = REQUESTS[index] ?? REQUESTS[0]!

  return (
    <div className="grid w-full max-w-md gap-2" {...pauseProps}>
      <PermissionRequest
        key={index}
        tool={request.tool}
        description={request.description}
        onDecision={(choice) => {
          handOver()
          setDecision(choice)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST DECISION / {decision.toUpperCase()}
      </p>
    </div>
  )
}
