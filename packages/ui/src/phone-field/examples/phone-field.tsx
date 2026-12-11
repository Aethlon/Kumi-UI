import * as React from "react"

import { PhoneField, formatPhoneNumber, type PhoneFieldValue } from "@kumi/ui/phone-field"

const STAGES: PhoneFieldValue[] = [
  { countryCode: "US", dialCode: "+1", number: "4155552671" },
  { countryCode: "GB", dialCode: "+44", number: "2079460958" },
  { countryCode: "IN", dialCode: "+91", number: "9811048200" },
  { countryCode: "US", dialCode: "+1", number: "" },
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

export default function PhoneFieldExample() {
  const [value, setValue] = React.useState<PhoneFieldValue>(STAGES[0] as PhoneFieldValue)
  const [second, setSecond] = React.useState<PhoneFieldValue>({
    countryCode: "IN",
    dialCode: "+91",
    number: "",
  })
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current] as PhoneFieldValue)
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-5">
      <PhoneField label="Mobile phone" value={value} onValueChange={setValue} />
      <PhoneField label="Alternate phone" value={second} onValueChange={setSecond} />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {value.dialCode} {formatPhoneNumber(value.number) || "—"} · SECOND / {second.dialCode}{" "}
        {formatPhoneNumber(second.number) || "—"}
      </p>
    </div>
  )
}
