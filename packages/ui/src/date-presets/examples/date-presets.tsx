import * as React from "react"

import { DatePresets } from "../date-presets"
import type { DatePresetSelection } from "../date-presets.types"

const STAGES = ["today", "last-7-days", "last-30-days", "this-month"] as const

const LABELS: Record<string, string> = {
  today: "TODAY",
  "last-7-days": "LAST 7 DAYS",
  "last-30-days": "LAST 30 DAYS",
  "this-month": "THIS MONTH",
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

export default function DatePresetsExample() {
  const [value, setValue] = React.useState<string>(STAGES[0])
  const [selection, setSelection] = React.useState<DatePresetSelection | null>(null)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
    setSelection(null)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-sm gap-3">
      <DatePresets
        value={value}
        onValueChange={(next) => {
          loop.handOver()
          setValue(next.id)
          setSelection(next)
        }}
      />
      <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
        {selection
          ? `${selection.label.toUpperCase()}: ${selection.start.toLocaleDateString("en-US")} – ${selection.end.toLocaleDateString("en-US")}`
          : `PERIOD: ${LABELS[value] ?? value.toUpperCase()}`}
      </p>
    </div>
  )
}
