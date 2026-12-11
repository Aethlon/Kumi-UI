import * as React from "react"

import { TextField } from "@kumi/ui/text-field"

const STAGES = ["aethlon-core", "kumi-ui", "relay-ops-x", "mono-repo"]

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

export default function TextFieldDemo() {
  const [value, setValue] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <TextField
        label="Workspace slug"
        prefix="kumi.sh/"
        value={value}
        onValueChange={setValue}
        hint="Used in public registry URLs."
        maxLength={32}
        copyable
      />
      <p className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        SLUG / {value || "EMPTY"}
      </p>
    </div>
  )
}
