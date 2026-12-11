import * as React from "react"

import { Field } from "@kumi/ui/field"
import { PasswordInput } from "@kumi/ui/password-input"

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

export default function PasswordInputDemo() {
  const [value, setValue] = React.useState("kumi-demo-4829")
  const [visible, setVisible] = React.useState(false)
  const loop = useLivingLoop(() => setVisible((current) => !current))

  return (
    <div {...loop}>
      <Field label="Access key" hint="Stored encrypted. Toggle to reveal.">
        <PasswordInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          visible={visible}
          onVisibleChange={setVisible}
          placeholder="••••••••••"
        />
      </Field>
    </div>
  )
}
