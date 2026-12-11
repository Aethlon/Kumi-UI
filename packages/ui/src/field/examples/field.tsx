import * as React from "react"

import { Field } from "@kumi/ui/field"
import { Input } from "@kumi/ui/input"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const PRESETS = [
  { relay: "RELAY-0420", callsign: "AETHLON-02", error: "Callsign is already registered." },
  { relay: "RELAY-0420", callsign: "AETHLON-03", error: undefined },
  { relay: "RELAY-1180", callsign: "AETHLON-03", error: undefined },
] as const

export default function FieldDemo() {
  const [stage, setStage] = React.useState(0)
  const [relay, setRelay] = React.useState<string>(PRESETS[0].relay)
  const [callsign, setCallsign] = React.useState<string>(PRESETS[0].callsign)
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setRelay(PRESETS[next].relay)
    setCallsign(PRESETS[next].callsign)
  })
  const preset = PRESETS[stage]
  return (
    <div {...loop} className="grid w-full max-w-sm gap-4">
      <Field label="Relay name" required hint="Shown in telemetry.">
        <Input value={relay} onChange={(event) => setRelay(event.target.value)} placeholder="RELAY-0420" />
      </Field>
      <Field
        label="Callsign"
        error={preset.error}
        hint={preset.error ? undefined : "This callsign is available."}
      >
        <Input value={callsign} onChange={(event) => setCallsign(event.target.value)} aria-invalid={preset.error ? true : undefined} />
      </Field>
    </div>
  )
}
