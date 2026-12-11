import * as React from "react"

import { CascadeSelect } from "../cascade-select"

const PARENTS = [
  { value: "fruit", label: "Fruit" },
  { value: "vegetables", label: "Vegetables" },
]
const CHILDREN: Record<string, { value: string; label: string }[]> = {
  fruit: [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
  ],
  vegetables: [
    { value: "carrot", label: "Carrot" },
    { value: "kale", label: "Kale" },
  ],
}

const STAGES: Array<{ parent: string; child: string }> = [
  { parent: "", child: "" },
  { parent: "fruit", child: "" },
  { parent: "fruit", child: "apple" },
  { parent: "vegetables", child: "carrot" },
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

export default function CascadeSelectExample() {
  const [parent, setParent] = React.useState(STAGES[2].parent)
  const [child, setChild] = React.useState(STAGES[2].child)
  const stageRef = React.useRef(2)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setParent(STAGES[stageRef.current].parent)
    setChild(STAGES[stageRef.current].child)
  })

  return (
    <div {...loop} className="grid w-full max-w-lg gap-3">
      <CascadeSelect
        parents={PARENTS}
        childrenByParent={CHILDREN}
        parentValue={parent}
        childValue={child}
        onParentChange={(next) => {
          setParent(next)
          setChild("")
        }}
        onChildChange={setChild}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PATH: {parent || "NONE"} / {child || "NONE"}
      </p>
    </div>
  )
}
