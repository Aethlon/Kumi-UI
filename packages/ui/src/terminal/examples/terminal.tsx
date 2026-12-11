import * as React from "react"

import { Terminal } from "@kumi/ui/terminal"
import { useDemoValues } from "@kumi/ui/playground"

type TerminalValues = { branch: string; showCursor: boolean }

const SCRIPT = [
  { type: "command", text: "kumi run --agent builder" },
  { type: "output", text: "Decomposed into 5 steps · plan ready" },
  { type: "command", text: "kumi deploy --relay RELAY-0420" },
  { type: "output", text: "✓ deployed in 2.4s" },
  { type: "error", text: "warning: RELAY-B77C heartbeat missed" },
] as const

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

export default function TerminalDemo() {
  const v = useDemoValues<TerminalValues>("terminal")
  const [count, setCount] = React.useState(2)
  const loop = useLivingLoop(() => {
    setCount((value) => (value >= SCRIPT.length ? 2 : value + 1))
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <Terminal
        title="kumi — zsh"
        branch={v.branch}
        showCursor={v.showCursor}
        lines={SCRIPT.slice(0, count).map((line) => ({ ...line }))}
      />
    </div>
  )
}
