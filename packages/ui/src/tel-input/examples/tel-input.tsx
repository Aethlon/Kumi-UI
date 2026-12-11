import * as React from "react"

import { TelInput } from "@kumi/ui/tel-input"

const STAGES = ["+1 555 000 1234", "+44 20 7946 0958", "555-12", "+81 90 1234 5678"]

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

export default function TelInputDemo() {
  const [value, setValue] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })
  const digits = value.replace(/\D/g, "").length
  const valid = digits >= 7 && digits <= 15 && !/[A-Za-z]/.test(value)
  return (
    <div {...loop} className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <TelInput label="Phone" required hint="Include the country code." value={value} onValueChange={setValue} />
        <p className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span
            aria-hidden
            className={`size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none ${valid ? "bg-rx-emerald" : "bg-rx-amber"}`}
          />
          {digits} DIGITS · {valid ? "VALID" : "NEEDS 7-15 DIGITS"}
        </p>
      </div>
      <TelInput label="Mobile" defaultValue="555-12" error="Enter 7 to 15 digits, including the country code." />
      <TelInput label="Desk phone" defaultValue="+44 20 7946 0958" disabled />
    </div>
  )
}
