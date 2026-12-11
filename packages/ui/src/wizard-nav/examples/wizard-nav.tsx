import * as React from "react"

import { WizardNav } from "@kumi/ui/wizard-nav"

const steps = [
  { id: "basics", label: "Basics", description: "Name the relay" },
  { id: "routing", label: "Routing", description: "Pick a channel" },
  { id: "confirm", label: "Confirm", description: "Review and finish" },
]

const panels = [
  "Name the relay and choose its workspace.",
  "Pick the routing channel the relay publishes to.",
  "Review the summary, then finish to create the relay.",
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
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

export default function WizardNavExample() {
  const [current, setCurrent] = React.useState(0)
  const [done, setDone] = React.useState(false)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % steps.length
    setCurrent(stageRef.current)
    setDone(false)
  })

  return (
    <div {...loop} className="flex w-full max-w-lg min-w-0 flex-col gap-3">
      <WizardNav
        steps={steps}
        current={current}
        onCurrentChange={(index) => {
          stageRef.current = index
          setCurrent(index)
          setDone(false)
        }}
        onComplete={() => setDone(true)}
      >
        <div className="rounded-lg border border-border/35 bg-card px-3.5 py-3">
          <p className="text-sm font-normal text-muted-foreground">{panels[current]}</p>
        </div>
      </WizardNav>
      {done ? (
        <p role="status" className="font-dotmatrix text-xs text-rx-emerald">
          RELAY CREATED / WIZARD COMPLETE
        </p>
      ) : null}
    </div>
  )
}

export { WizardNavExample }
