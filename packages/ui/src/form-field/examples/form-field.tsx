import * as React from "react"

import { FormField } from "@kumi/ui/form-field"
import { Input } from "@kumi/ui/input"
import { Textarea } from "@kumi/ui/textarea"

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
  { relayName: "RELAY-0420", summary: "Weekly sync notes for the relay team.", callsign: "AETHLON-02", showError: true },
  { relayName: "RELAY-0420", summary: "Weekly sync notes for the relay team.", callsign: "AETHLON-03", showError: false },
  { relayName: "RELAY-1180", summary: "Relay health, links and traffic for this week.", callsign: "AETHLON-03", showError: false },
] as const

export default function FormFieldDemo() {
  const [stage, setStage] = React.useState(0)
  const [relayName, setRelayName] = React.useState<string>(PRESETS[0].relayName)
  const [summary, setSummary] = React.useState<string>(PRESETS[0].summary)
  const [callsign, setCallsign] = React.useState<string>(PRESETS[0].callsign)
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setRelayName(PRESETS[next].relayName)
    setSummary(PRESETS[next].summary)
    setCallsign(PRESETS[next].callsign)
  })
  const showError = PRESETS[stage].showError

  return (
    <div {...loop} className="grid w-full max-w-sm gap-4">
      <FormField label="Relay name" required maxLength={24} value={relayName} hint="Shown in telemetry and status pages.">
        <Input value={relayName} onChange={(event) => setRelayName(event.target.value)} placeholder="RELAY-0420" />
      </FormField>
      <FormField label="Summary" optional maxLength={140} value={summary} hint="One line for search results.">
        <Textarea value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="What does this relay do?" />
      </FormField>
      <FormField
        label="Callsign"
        required
        value={callsign}
        error={showError ? "Callsign is already registered." : undefined}
        hint={showError ? undefined : "This callsign is available."}
      >
        <Input value={callsign} onChange={(event) => setCallsign(event.target.value)} aria-invalid={showError ? true : undefined} />
      </FormField>
    </div>
  )
}
