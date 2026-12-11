import * as React from "react"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@kumi/ui/input-otp"

const CODE_STAGES = ["", "42", "4289", "428913"]

/* Living preview: a calm autoplay of the primary state change (the
   code fills slot by slot until it is complete). It pauses on
   hover/focus, hands over permanently on the first interaction, and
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

export default function InputOtpDemo() {
  const [code, setCode] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % CODE_STAGES.length
    setCode(CODE_STAGES[stageRef.current])
  })
  const complete = code.length === 6
  return (
    <div {...loop} className="grid max-w-full gap-3">
      <InputOTP maxLength={6} aria-label="One-time code" value={code} onChange={setCode}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p aria-live="polite" className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground">
        <span
          aria-hidden
          className={
            "inline-block size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none " +
            (complete ? "bg-rx-emerald" : "bg-rx-amber")
          }
        />
        {"CODE " + code.padEnd(6, "·")}
        <span className="uppercase">{complete ? "Complete" : "Incomplete"}</span>
      </p>
    </div>
  )
}
