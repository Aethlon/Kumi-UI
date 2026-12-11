import * as React from "react"

import { PostcodeInput, type PostcodeCountry } from "@kumi/ui/postcode-input"

const STAGES: Array<{ country: PostcodeCountry; value: string; label: string }> = [
  { country: "US", value: "94105", label: "ZIP code" },
  { country: "UK", value: "SW1A 1AA", label: "Postcode" },
  { country: "IN", value: "110001", label: "PIN code" },
  { country: "US", value: "", label: "ZIP code" },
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

export default function PostcodeInputExample() {
  const [stage, setStage] = React.useState(STAGES[0] as (typeof STAGES)[number])
  const [value, setValue] = React.useState(stage.value)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    const next = STAGES[stageRef.current] as (typeof STAGES)[number]
    setStage(next)
    setValue(next.value)
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-4">
      <PostcodeInput label={stage.label} country={stage.country} value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PATTERN / {stage.country} · VALUE / {(value || "—").toUpperCase()}
      </p>
    </div>
  )
}
