import * as React from "react"

import { TerminalPane, type TerminalPaneLine } from "@kumi/ui/terminal-pane"

const PAIRS: { command: string; output: string }[] = [
  { command: "npm run dev", output: "ready in 412ms — http://localhost:3000" },
  { command: "npm test", output: "42 passed in 1.8s" },
  { command: "kumi deploy", output: "✓ deployed in 2.4s" },
]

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

export default function TerminalPaneExample() {
  const [lines, setLines] = React.useState<TerminalPaneLine[]>([
    { type: "command", text: PAIRS[0].command },
    { type: "output", text: PAIRS[0].output },
  ])
  const pairRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    pairRef.current = (pairRef.current + 1) % PAIRS.length
    const pair = PAIRS[pairRef.current]
    setLines((prev) =>
      [
        ...prev,
        { type: "command" as const, text: pair.command },
        { type: "output" as const, text: pair.output },
      ].slice(-6),
    )
  })

  function run(command: string) {
    loop.handOver()
    setLines((prev) => [
      ...prev,
      { type: "command", text: command },
      { type: "output", text: "ran: " + command },
    ])
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <TerminalPane lines={lines} promptContext="jenit@kumi ~/grid" onSubmit={run} />
    </div>
  )
}
