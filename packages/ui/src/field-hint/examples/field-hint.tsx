import * as React from "react"

import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FieldHint } from "@kumi/ui/field-hint"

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
  { username: "", showHint: true },
  { username: "ada", showHint: true },
  { username: "ada_lovelace", showHint: false },
] as const

export function FieldHintExample() {
  const [stage, setStage] = React.useState(0)
  const [username, setUsername] = React.useState<string>(PRESETS[0].username)
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setUsername(PRESETS[next].username)
  })
  const showHint = PRESETS[stage].showHint

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="field-hint-username" optional>
          Username
        </FieldLabel>
        <Input
          id="field-hint-username"
          value={username}
          aria-describedby={showHint ? "field-hint-username-hint" : undefined}
          onChange={(event) => setUsername(event.target.value)}
        />
        <FieldHint id="field-hint-username-hint">
          {showHint ? "3-20 characters, letters and numbers only." : null}
        </FieldHint>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          describedby={showHint ? "field-hint-username-hint" : "-"} · {username.length}/20
        </p>
      </div>
    </div>
  )
}

export default FieldHintExample
