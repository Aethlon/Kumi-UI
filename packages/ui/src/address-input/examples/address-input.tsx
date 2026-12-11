import * as React from "react"

import { AddressInput, EMPTY_ADDRESS, isCompleteAddress, type AddressValue } from "@kumi/ui/address-input"

const STAGES: AddressValue[] = [
  { street: "14 Camden Yard", city: "London", region: "Greater London", postcode: "NW1 8QU" },
  { street: "900 Trinity Street", city: "Austin", region: "TX", postcode: "78701" },
  { street: "221B Baker Street", city: "London", region: "", postcode: "" },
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

export default function AddressInputExample() {
  const [value, setValue] = React.useState<AddressValue>(STAGES[0])
  const [second, setSecond] = React.useState<AddressValue>(EMPTY_ADDRESS)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-lg gap-5">
      <AddressInput label="Delivery address" value={value} onValueChange={setValue} />
      <AddressInput label="Billing address" value={second} onValueChange={setSecond} />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {isCompleteAddress(value) ? `${value.city.toUpperCase()} ${value.postcode.toUpperCase()}` : "INCOMPLETE"} / BILLING /{" "}
        {isCompleteAddress(second) ? second.city.toUpperCase() : "EMPTY"}
      </p>
    </div>
  )
}
