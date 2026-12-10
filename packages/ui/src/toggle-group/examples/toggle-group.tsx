import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@kumi/ui/toggle-group"

const ALIGN_STAGES: string[][] = [["center"], ["right"], ["left"], ["center"]]
const FORMAT_STAGES: string[][] = [["bold"], ["bold", "italic"], ["italic"], ["bold"]]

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

export default function ToggleGroupDemo() {
  const [align, setAlign] = React.useState<string[]>(ALIGN_STAGES[0])
  const [format, setFormat] = React.useState<string[]>(FORMAT_STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ALIGN_STAGES.length
    setAlign(ALIGN_STAGES[stageRef.current])
    setFormat(FORMAT_STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid gap-4">
      <ToggleGroup
        aria-label="Text alignment"
        value={align}
        onValueChange={(value) => setAlign(value as string[])}
        variant="outline"
      >
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Text formatting"
        value={format}
        onValueChange={(value) => setFormat(value as string[])}
        multiple
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
