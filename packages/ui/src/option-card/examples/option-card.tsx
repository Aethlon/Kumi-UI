import * as React from "react"
import { ChartBarIcon as ChartBar, ShieldCheckIcon as ShieldCheck } from "@kumi/icons"

import { OptionCard } from "../option-card"

const STAGES = ["analytics", "security"]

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

export default function OptionCardExample() {
  const [selected, setSelected] = React.useState(STAGES[0] as string)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setSelected(STAGES[stageRef.current] as string)
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-2" role="group" aria-label="Add-on">
      <OptionCard
        value="analytics"
        title="Analytics"
        description="Product usage dashboards"
        meta="+$6"
        icon={<ChartBar size={18} weight="light" aria-hidden />}
        selected={selected === "analytics"}
        onSelectedChange={(_, value) => { if (value) setSelected(value) }}
      />
      <OptionCard
        value="security"
        title="Security review"
        description="Quarterly access audit"
        meta="+$12"
        icon={<ShieldCheck size={18} weight="light" aria-hidden />}
        selected={selected === "security"}
        onSelectedChange={(_, value) => { if (value) setSelected(value) }}
      />
      <p
        key={selected}
        className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
        style={{ animationDuration: "200ms" }}
      >
        SELECTED: {selected.toUpperCase()}
      </p>
    </div>
  )
}
