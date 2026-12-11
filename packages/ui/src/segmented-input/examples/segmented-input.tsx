import * as React from "react"

import { SegmentedInput } from "@kumi/ui/segmented-input"

const CODE_STAGES = ["", "KM", "KM42", "KM42QX7P"] as const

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

function SegmentedInputExample() {
  const [code, setCode] = React.useState<string>(CODE_STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % CODE_STAGES.length
    setCode(CODE_STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-4">
      <SegmentedInput
        label="License key"
        hint="Paste a full key or type it box by box"
        length={8}
        groupSize={4}
        value={code}
        onChange={setCode}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"code=" + (code || "—")}
      </p>
    </div>
  )
}

export { SegmentedInputExample }
export default SegmentedInputExample
