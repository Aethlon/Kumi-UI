import * as React from "react"

import { SourceMap } from "@kumi/ui/source-map"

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

const FIELDS = [
  { id: "f1", label: "Term", value: "24 months", snippet: "24 months" },
  { id: "f2", label: "Effective", value: "Jan 15, 2027", snippet: "Jan 15, 2027" },
  { id: "f3", label: "Commit", value: "$4,200 / mo", snippet: "$4,200" },
  { id: "f4", label: "Late fee", value: null },
]

export default function SourceMapDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % FIELDS.length))
  const fields = [...FIELDS.slice(stage), ...FIELDS.slice(0, stage)]

  return (
    <div {...loop.loopProps}>
      <SourceMap
        key={stage}
        documentTitle="msa-amendment-09.txt"
        documentBody="Master Services Agreement renewal runs for 24 months starting Jan 15, 2027. Monthly platform commit is $4,200 with Net 30 settlement terms."
        fields={fields}
      />
    </div>
  )
}
