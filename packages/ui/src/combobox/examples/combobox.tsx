import * as React from "react"

import { Combobox, type ComboboxItemOption } from "@kumi/ui/combobox"
import { Field } from "@kumi/ui/field"
import { useDemoValues } from "@kumi/ui/playground"

type ComboboxValues = {
  loading: boolean
  disabled: boolean
  placeholder: string
}

// Object items: `value` is the string id handed to onValueChange,
// `label` is what the list/input shows, `group` renders labelled blocks.
const RELAYS: ComboboxItemOption[] = [
  { value: "relay-0420", label: "RELAY-0420 - North gate", group: "North wing" },
  { value: "relay-013f", label: "RELAY-013F - North lab", group: "North wing" },
  { value: "relay-b77c", label: "RELAY-B77C - South gate", group: "South wing" },
  { value: "relay-9f2a", label: "RELAY-9F2A - South lab", group: "South wing" },
]

// Plain string items still work unchanged (value === label).
const ZONES = ["ZONE-A", "ZONE-B", "ZONE-C"]

const STAGES: (string | null)[] = [null, "relay-0420", "relay-013f", "relay-b77c"]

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

export default function ComboboxDemo() {
  const v = useDemoValues<ComboboxValues>("combobox")
  const [relay, setRelay] = React.useState<string | null>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setRelay(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid max-w-xs gap-4">
      <Field label="Target relay">
        <Combobox
          items={RELAYS}
          value={relay}
          onValueChange={setRelay}
          placeholder={v.placeholder}
          loading={v.loading}
          disabled={v.disabled}
        />
      </Field>
      <Field label="Zone">
        <Combobox items={ZONES} placeholder="Search zones..." />
      </Field>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {relay ? relay.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}
