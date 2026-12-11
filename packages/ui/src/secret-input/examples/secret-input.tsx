import * as React from "react"

import { SecretInput } from "@kumi/ui/secret-input"

const PASSPHRASES = ["", "low", "GoodPass1", "GoodPass1!x"] as const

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

function SecretInputExample() {
  const [secret, setSecret] = React.useState<string>("")
  const [strength, setStrength] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PASSPHRASES.length
    setSecret(PASSPHRASES[stageRef.current])
  })

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <SecretInput
        label="Create passphrase"
        value={secret}
        hint="8+ characters with mixed case, a digit, and a symbol scores best"
        onChange={(event) => setSecret(event.target.value)}
        onStrengthChange={(_score, label) => setStrength(label)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"length=" + secret.length + " · strength=" + (strength || "Empty")}
      </p>
    </div>
  )
}

export { SecretInputExample }
export default SecretInputExample
