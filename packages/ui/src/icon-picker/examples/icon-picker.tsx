import * as React from "react"

import { IconPicker } from "@kumi/ui/icon-picker"
import { Badge } from "@kumi/ui/badge"

const ICON_STAGES = ["star", "heart", "bell", "calendar"]

/* Living preview: a calm autoplay of the primary state change (the
   selected icon cycles through the grid). It pauses on hover/focus,
   hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion. */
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

export default function IconPickerDemo() {
  const [icon, setIcon] = React.useState("star")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ICON_STAGES.length
    setIcon(ICON_STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <IconPicker label="Pick an icon" value={icon} onValueChange={setIcon} />
      <p aria-live="polite" className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {icon}
        </Badge>
      </p>
      <IconPicker label="Disabled" defaultValue="bell" disabled />
    </div>
  )
}
