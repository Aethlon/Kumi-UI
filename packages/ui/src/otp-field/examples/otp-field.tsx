import * as React from "react"

import { OtpField } from "@kumi/ui/otp-field"

const STAGES = ["", "K", "KM48", "KM4829"]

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

function OtpFieldExample() {
  const [code, setCode] = React.useState(STAGES[0] as string)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setCode(STAGES[stageRef.current] as string)
  })

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-4">
      <OtpField label="One-time code" hint="We sent a 6-character code to your inbox" value={code} onChange={setCode} />
      <p
        key={code}
        aria-live="polite"
        className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
        style={{ animationDuration: "200ms" }}
      >
        {"code=" + (code || "—")}
      </p>
    </div>
  )
}

export { OtpFieldExample }
export default OtpFieldExample
