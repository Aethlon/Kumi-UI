import * as React from "react"

import { EditableValue } from "@kumi/ui/editable-value"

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

const TOKEN_PRESETS = ["128000", "132500", "96000"] as const
const BUDGET_PRESETS = ["84.5", "92", "76.25"] as const

function EditableValueExample() {
  const [stage, setStage] = React.useState(0)
  const [tokens, setTokens] = React.useState<string>(TOKEN_PRESETS[0])
  const [budget, setBudget] = React.useState<string>(BUDGET_PRESETS[0])
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % TOKEN_PRESETS.length
    setStage(next)
    setTokens(TOKEN_PRESETS[next])
    setBudget(BUDGET_PRESETS[next])
  })
  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-4">
      <EditableValue value={tokens} suffix="tokens" onSave={setTokens} ariaLabel="Edit token budget" />
      <EditableValue value={budget} suffix="%" onSave={setBudget} ariaLabel="Edit utilization percent" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"tokens=" + (tokens || "-") + " · budget=" + (budget || "-") + "%"}
      </p>
    </div>
  )
}

export { EditableValueExample }
export default EditableValueExample
