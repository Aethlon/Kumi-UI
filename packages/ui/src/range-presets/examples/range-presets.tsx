import * as React from "react"

import { RangePresets } from "../range-presets"

const PRESETS = [
  { id: "under-50", label: "Under $50", min: 0, max: 50 },
  { id: "50-100", label: "$50–$100", min: 50, max: 100 },
  { id: "100-250", label: "$100–$250", min: 100, max: 250 },
  { id: "250-plus", label: "$250+", min: 250, max: 1000 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function RangePresetsExample() {
  const [presetId, setPresetId] = React.useState("50-100")
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PRESETS.length
    setPresetId(PRESETS[stageRef.current].id)
  })
  const range = PRESETS.find((p) => p.id === presetId) ?? PRESETS[1]

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <RangePresets
        presets={PRESETS}
        value={presetId}
        onValueChange={(preset) => setPresetId(preset.id)}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        RANGE: ${range.min} – ${range.max}
      </p>
    </div>
  )
}
