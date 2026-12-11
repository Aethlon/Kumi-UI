import * as React from "react"

import { InlineDiff, type InlineDiffSegment } from "@kumi/ui/inline-diff"

const SEGMENTS: InlineDiffSegment[] = [
  { kind: "same", text: "The quick " },
  { kind: "del", text: "brown fox" },
  { kind: "add", text: "red panda" },
  { kind: "same", text: " jumps over the " },
  { kind: "del", text: "lazy dog" },
  { kind: "add", text: "sleeping cat" },
  { kind: "same", text: ", then settles into the shade." },
]

/* Deterministic chunk order for the living preview: each tick activates the
   next change chunk (pending -> accepted, then on a later pass -> rejected). */
const ORDER = [0, 1, 2, 3, 0, 2]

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

export default function InlineDiffDemo() {
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    const chunks = wrapRef.current?.querySelectorAll<HTMLButtonElement>("button[data-kind]")
    const index = ORDER[stepRef.current % ORDER.length] ?? 0
    stepRef.current += 1
    chunks?.[index]?.click()
  })

  return (
    <div ref={wrapRef} {...loop.loopProps} className="w-full max-w-xl">
      <InlineDiff segments={SEGMENTS} interactive />
    </div>
  )
}
