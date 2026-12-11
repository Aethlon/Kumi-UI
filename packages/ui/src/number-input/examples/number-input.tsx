import * as React from "react"

import { Field } from "@kumi/ui/field"
import { NumberInput } from "@kumi/ui/number-input"

const STAGES = [128, 256, 512, 64]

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

export default function NumberInputDemo() {
  const [tokens, setTokens] = React.useState<number>(STAGES[0] as number)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setTokens(STAGES[stageRef.current] as number)
  })

  return (
    <div {...loop} className="flex flex-wrap gap-4">
      <Field label="Tokens (k)">
        <NumberInput
          value={tokens}
          min={0}
          max={1024}
          step={8}
          onValueChange={(value) => setTokens(value ?? 0)}
        />
      </Field>
      <Field label="Percent">
        <NumberInput defaultValue={62} min={0} max={100} />
      </Field>
    </div>
  )
}
