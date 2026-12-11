import * as React from "react"

import { FontPicker } from "@kumi/ui/font-picker"
import { Badge } from "@kumi/ui/badge"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const PRESETS = ["serif", "mono", "sans", "palatino"] as const

export default function FontPickerDemo() {
  const [stage, setStage] = React.useState(0)
  const [font, setFont] = React.useState<string>(PRESETS[0])
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setFont(PRESETS[next])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <FontPicker label="Typeface" value={font} onValueChange={setFont} previewText="Design telemetry for calm systems." />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected <Badge variant="secondary" className="font-dotmatrix">{font}</Badge>
      </p>
      <FontPicker label="Disabled" defaultValue="mono" disabled previewText="Unavailable while disabled." />
    </div>
  )
}
