import * as React from "react"

import { EmailInput } from "@kumi/ui/email-input"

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

const PRESETS = ["ada@example.com", "grace@analytical.example.org", "lin@relay.example.net"] as const

export default function EmailInputDemo() {
  const [stage, setStage] = React.useState(0)
  const [value, setValue] = React.useState<string>(PRESETS[0])
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setValue(PRESETS[next])
  })
  const domain = value.includes("@") ? value.split("@")[1] ?? "" : ""
  return (
    <div {...loop} className="grid w-full max-w-sm gap-6">
      <EmailInput
        label="Email"
        required
        hint="We only use this for sign-in and receipts."
        value={value}
        onValueChange={setValue}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        DOMAIN {domain || "-"} · {value.length} CHARS
      </p>
      <EmailInput label="Billing email" defaultValue="ada@old.example.com" error="This address is already in use." />
      <EmailInput label="Recovery email" defaultValue="ada@recovery.example.com" disabled />
    </div>
  )
}
