import * as React from "react"

import { GuidanceSlider } from "@kumi/ui/guidance-slider"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  size: "md" | "sm"
  disabled: boolean
}

const PRESETS = [7.5, 12, 20, 3] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function GuidanceSliderExample() {
  const v = useDemoValues<Values>("guidance-slider")
  const [guidance, setGuidance] = React.useState(7.5)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || v.disabled || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setGuidance((current) => {
        const index = PRESETS.indexOf(current as (typeof PRESETS)[number])
        return PRESETS[(index + 1) % PRESETS.length] ?? 7.5
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped, v.disabled])

  return (
    <div
      className="flex w-full max-w-sm min-w-0 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <GuidanceSlider
        value={guidance}
        onValueChange={setGuidance}
        size={v.size}
        disabled={v.disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-dotmatrix tabular-nums">
          CFG {guidance.toFixed(1)}
        </Badge>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        PROMPT ADHERENCE {Math.round((guidance / 30) * 100)}%
      </p>
    </div>
  )
}

export { GuidanceSliderExample }
export default GuidanceSliderExample
