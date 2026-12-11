import * as React from "react"

import { BreadcrumbTrail } from "@kumi/ui/breadcrumb-trail"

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

export default function BreadcrumbTrailExample() {
  const [session, setSession] = React.useState(4815)
  const loop = useLivingLoop(() => setSession((value) => value + 1))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-6">
      <BreadcrumbTrail
        maxItems={4}
        onItemClick={() => loop.handOver()}
        items={[
          { label: "Workspace", href: "#/workspace" },
          { label: "Agents", href: "#/agents" },
          { label: "Relay 02", href: "#/relay-02" },
          { label: "Telemetry", href: "#/telemetry" },
          { label: "Sessions", href: "#/sessions" },
          { label: `Session ${session}` },
        ]}
      />
      <BreadcrumbTrail
        variant="compact"
        items={[
          { label: "Home", href: "#/" },
          { label: "Docs", href: "#/docs" },
          { label: "Navigation" },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        PAGE / SESSION {session}
      </p>
    </div>
  )
}

export { BreadcrumbTrailExample }
