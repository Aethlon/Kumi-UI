import * as React from "react"

import { JumpTo, type JumpToItem } from "@kumi/ui/jump-to"

const ITEMS: JumpToItem[] = [
  { id: "billing", label: "Billing", href: "#billing" },
  { id: "team", label: "Team members", href: "#team" },
  { id: "api-keys", label: "API keys", href: "#api-keys" },
]
const ORDER = ["billing", "team", "api-keys"] as const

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

export default function JumpToDemo() {
  const [target, setTarget] = React.useState("billing")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ORDER.length
    setTarget(ORDER[indexRef.current] ?? "billing")
  })

  return (
    <div {...loop} className="flex flex-col gap-3">
      <JumpTo
        label="Jump to setting"
        description="Changes apply immediately."
        items={ITEMS}
        value={target}
        onValueChange={(id) => setTarget(id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SETTING / {target.toUpperCase()}
      </p>
    </div>
  )
}
