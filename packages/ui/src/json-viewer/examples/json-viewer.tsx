import * as React from "react"

import { JsonViewer } from "@kumi/ui/json-viewer"

const DATA = {
  run_id: "RUN_013",
  status: "running",
  agent: "planner",
  live: true,
  tokens: { input: 1284, output: 512 },
  targets: ["relay-07", "relay-12"],
}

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

export default function JsonViewerDemo() {
  const wrapRef = React.useRef<HTMLDivElement>(null)

  const loop = useLivingLoop(() => {
    wrapRef.current?.querySelector<HTMLButtonElement>("button[aria-expanded]")?.click()
  })

  return (
    <div ref={wrapRef} {...loop.loopProps} className="w-full max-w-xl">
      <JsonViewer title="Run payload" data={DATA} />
    </div>
  )
}
