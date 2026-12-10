import * as React from "react"

import { InlineEdit } from "@kumi/ui/inline-edit"

const TITLE_STAGES = ["Launch checklist", "Ship it", "v2.0 checklist"]

/* Living preview: a calm autoplay of the primary state change (the title
   value cycles without entering edit mode). It pauses on hover/focus,
   hands over permanently on the first user interaction, and stays static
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

function InlineEditExample() {
  const [title, setTitle] = React.useState(TITLE_STAGES[0])
  const [owner, setOwner] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % TITLE_STAGES.length
    setTitle(TITLE_STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <InlineEdit label="Title" value={title} onSave={setTitle} />
      <InlineEdit label="Owner" value={owner} placeholder="Assign an owner" onSave={setOwner} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"title=" + (title || "-") + " / owner=" + (owner || "-")}
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Hold the title to rename it; clicking it works too.
      </p>
    </div>
  )
}

export { InlineEditExample }
export default InlineEditExample
