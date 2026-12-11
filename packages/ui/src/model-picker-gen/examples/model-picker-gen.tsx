import * as React from "react"

import { ModelPickerGen } from "@kumi/ui/model-picker-gen"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  vramBudgetGb: number
  disabled: boolean
}

const MODEL_IDS = [
  "illustrious-xl",
  "sdxl-turbo",
  "flux-schnell",
  "flux-dev",
  "pony-diffusion",
  "sd35-large",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: selection steps through every model every 2.6s against
   the Customize VRAM budget below the stage, pausing on hover/focus and
   handing over permanently on the first pick. */
function ModelPickerGenExample() {
  const v = useDemoValues<Values>("model-picker-gen")
  const [model, setModel] = React.useState("illustrious-xl")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || v.disabled || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setModel((current) => {
        const index = MODEL_IDS.indexOf(current)
        return MODEL_IDS[(index + 1) % MODEL_IDS.length] ?? "illustrious-xl"
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped, v.disabled])

  return (
    <div
      className="flex w-full max-w-md min-w-0 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <ModelPickerGen
        value={model}
        onValueChange={(next) => {
          setStopped(true)
          setModel(next)
        }}
        vramBudgetGb={v.vramBudgetGb}
        disabled={v.disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-dotmatrix uppercase">Model · {model}</Badge>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          BUDGET {v.vramBudgetGb} GB
        </span>
      </div>
    </div>
  )
}

export { ModelPickerGenExample }
export default ModelPickerGenExample
