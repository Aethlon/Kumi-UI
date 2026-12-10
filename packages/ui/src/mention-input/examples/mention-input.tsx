import * as React from "react"

import { MentionInput } from "@kumi/ui/mention-input"

/* Living example: the field types a mention query on its own so the anchored
   listbox opens and filters. Pauses on hover/focus, hands over permanently on
   first press, static under prefers-reduced-motion. */
const MENTIONS = [
  { id: "settings", label: "settings.tsx", detail: "~/src/settings.tsx" },
  { id: "tokens", label: "tokens.css", detail: "~/src/styles" },
  { id: "relay", label: "RELAY-0420", detail: "grid channel" },
]
const DRAFTS = ["Reference: ", "Reference: @", "Reference: @s", "Reference: @set"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function MentionInputDemo() {
  const [value, setValue] = React.useState(DRAFTS[0])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % DRAFTS.length
      setValue(DRAFTS[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="w-full max-w-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <MentionInput
        mentions={MENTIONS}
        value={value}
        onValueChange={setValue}
        placeholder="Reference a file with @…"
      />
    </div>
  )
}
