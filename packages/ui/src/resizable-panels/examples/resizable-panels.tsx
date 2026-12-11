import * as React from "react"

import { ResizablePanelGroup } from "@kumi/ui/resizable-panels"

const STAGES = [50, 64, 36]

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ResizablePanelsDemo() {
  const [split, setSplit] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setSplit(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="flex w-full flex-col gap-2">
      <ResizablePanelGroup
        className="h-48"
        split={split}
        onSplitChange={setSplit}
        panels={[
          <div key="a">
            <p className="text-sm font-normal">Files</p>
            <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">DRAG THE HANDLE</p>
          </div>,
          <div key="b">
            <p className="text-sm font-normal">Editor</p>
            <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">SRC/SETTINGS.TSX</p>
          </div>,
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SPLIT / {Math.round(split)}%
      </p>
    </div>
  )
}
