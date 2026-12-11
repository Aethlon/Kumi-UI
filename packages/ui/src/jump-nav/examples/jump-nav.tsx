import * as React from "react"

import { JumpNav, type JumpNavItem } from "@kumi/ui/jump-nav"

const ITEMS: JumpNavItem[] = [
  { id: "overview", label: "Overview", href: "/overview" },
  { id: "runs", label: "Runs", href: "/runs" },
  { id: "agents", label: "Agents", href: "/agents" },
  { id: "billing", label: "Billing", href: "/billing", disabled: true },
]
const ORDER = ["overview", "runs", "agents"] as const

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

export default function JumpNavDemo() {
  const [value, setValue] = React.useState("runs")
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ORDER.length
    setValue(ORDER[indexRef.current] ?? "runs")
  })
  const selected = ITEMS.find((item) => item.id === value)

  return (
    <div {...loop} className="flex flex-col gap-3">
      <JumpNav
        items={ITEMS}
        value={value}
        onValueChange={(id) => setValue(id)}
        onJump={(item) => setValue(item.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        DESTINATION / {(selected?.label ?? "Runs").toUpperCase()}
      </p>
    </div>
  )
}
