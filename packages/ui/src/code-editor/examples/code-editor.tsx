import * as React from "react"

import { CodeEditor } from "@kumi/ui/code-editor"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const LINES = [
  "export function RelayCard() {",
  '  return <Status tone="live" />',
  "}",
]
const STAGES = LINES.map((_, index) => LINES.slice(0, index + 1).join("\n"))

export default function CodeEditorDemo() {
  const [stage, setStage] = React.useState(1)
  const [value, setValue] = React.useState(STAGES[1] ?? "")
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % STAGES.length
    setStage(next)
    setValue(STAGES[next] ?? "")
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <CodeEditor
        filename="relay-card.tsx"
        value={value}
        onValueChange={(next) => {
          loop.handOver()
          setValue(next)
        }}
      />
    </div>
  )
}
