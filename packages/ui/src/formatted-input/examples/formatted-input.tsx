import * as React from "react"

import { FormattedInput } from "@kumi/ui/formatted-input"

function formatSku(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 9)
  return cleaned.replace(/(.{3})(?=.)/g, "$1-")
}

const SKU_STAGES = ["", "KM4", "KM4-2QX", "AB1-9Z3"]

/* Living preview: a calm autoplay of the primary state change (the
   SKU value fills in its formatted groups). It pauses on hover/focus,
   hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion. */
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

function FormattedInputExample() {
  const [sku, setSku] = React.useState("")
  const [raw, setRaw] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SKU_STAGES.length
    const next = SKU_STAGES[stageRef.current]
    setSku(next)
    setRaw(next.replace(/-/g, ""))
  })
  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <FormattedInput
        label="SKU"
        hint="Letters and digits, grouped in threes"
        format={formatSku}
        parse={(formatted) => formatted.replace(/-/g, "")}
        suffix="NEW"
        value={sku}
        onValueChange={(formatted, unformatted) => {
          setSku(formatted)
          setRaw(unformatted)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"sku=" + (sku || "—") + " · raw=" + (raw || "—")}
      </p>
    </div>
  )
}

export { FormattedInputExample }
export default FormattedInputExample
