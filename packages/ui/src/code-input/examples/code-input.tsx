import * as React from "react"

import { CodeInput } from "@kumi/ui/code-input"

const STAGES: string[] = ["KUMI-2026-PRO", "SAVE-10", "TEAM-2026", "KUMI-LOCKED"]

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

export default function CodeInputDemo() {
  const [code, setCode] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setCode(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-6">
      <CodeInput label="Promo code" required hint="Tap copy to reuse this code." value={code} onValueChange={setCode} pattern="^[A-Z0-9-]+$" patternError="Use uppercase letters, digits and hyphens." />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">{code.length} CHARS / {code || "EMPTY"}</p>
      <CodeInput label="Coupon" defaultValue="save10" pattern="^[A-Z0-9-]+$" error="Use uppercase letters, digits and hyphens." />
      <CodeInput label="Locked code" defaultValue="KUMI-LOCKED" disabled />
    </div>
  )
}
