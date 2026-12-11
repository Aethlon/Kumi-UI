import * as React from "react"

import { TextArea } from "@kumi/ui/text-area"

const STAGES = [
  "Keep responses concise, pure monochrome, and citation-backed.",
  "Summarize the relay log, then list the open follow-ups.",
  "Draft the handoff note for the next operator on watch.",
  "Cite every claim inline; flag anything unverified.",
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

export default function TextAreaDemo() {
  const [value, setValue] = React.useState(STAGES[0])
  const [lastSent, setLastSent] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <TextArea
        label="System instructions"
        value={value}
        onValueChange={setValue}
        maxLength={240}
        onSubmit={(next) => setLastSent(typeof next === "string" ? next : "")}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        LAST SENT / {lastSent ? `"${lastSent}"` : "NONE — PRESS ⌘↵ TO SEND"}
      </p>
    </div>
  )
}
