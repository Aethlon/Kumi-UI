import * as React from "react"

import { Chip } from "@kumi/ui/chip"
import { useDemoValues } from "@kumi/ui/playground"

type ChipValues = {
  variant: "default" | "secondary" | "muted" | "outline" | "brand"
  selected: boolean
}

const STAGES: ChipValues[] = [
  { variant: "brand", selected: true },
  { variant: "muted", selected: false },
  { variant: "default", selected: true },
  { variant: "outline", selected: false },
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
    handedOver,
    props: {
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
      onClick: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function ChipDemo() {
  const v = useDemoValues<ChipValues>("chip")
  const [removed, setRemoved] = React.useState(false)
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % STAGES.length))

  /* A playground control change takes over from the autoplay loop; the
     initial values are the first stage, so the loop and the controls agree
     until the user touches one. */
  const initialValues = React.useRef(JSON.stringify(v))
  const playgroundTouched = JSON.stringify(v) !== initialValues.current
  const effective = playgroundTouched ? v : STAGES[stage % STAGES.length]

  /* Changing a playground control brings the chip back so every
     combination stays visible after a remove. */
  React.useEffect(() => {
    setRemoved(false)
  }, [v.variant, v.selected])

  return (
    <div {...loop.props} className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {removed ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">
            CHIP REMOVED - CHANGE A CONTROL TO RESTORE
          </span>
        ) : (
          <Chip
            variant={effective.variant}
            selected={effective.selected}
            onRemove={() => setRemoved(true)}
          >
            pinned
          </Chip>
        )}
      </div>
      <p className="text-xs font-normal text-muted-foreground">
        Hold the chip to reveal a remove confirm; the x button always works.
      </p>
    </div>
  )
}
