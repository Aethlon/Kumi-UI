import * as React from "react"

import { SamplerPicker } from "@kumi/ui/sampler-picker"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  disabled: boolean
}

const SAMPLER_IDS = ["euler-a", "euler", "dpm2m-karras", "dpm-sde", "ddim", "unipc"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: selection steps through every sampler every 2.6s,
   pausing on hover/focus and handing over permanently on the first pick. */
function SamplerPickerExample() {
  const v = useDemoValues<Values>("sampler-picker")
  const [sampler, setSampler] = React.useState("dpm2m-karras")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || v.disabled || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setSampler((current) => {
        const index = SAMPLER_IDS.indexOf(current)
        return SAMPLER_IDS[(index + 1) % SAMPLER_IDS.length] ?? "dpm2m-karras"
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
      <SamplerPicker
        value={sampler}
        onValueChange={(next) => {
          setStopped(true)
          setSampler(next)
        }}
        variant={v.variant}
        disabled={v.disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-dotmatrix uppercase">Sampler · {sampler}</Badge>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {sampler === "euler" || sampler === "euler-a" ? "PAIRS WELL WITH 20–30 STEPS" : "PAIRS WELL WITH 25–40 STEPS"}
        </span>
      </div>
    </div>
  )
}

export { SamplerPickerExample }
export default SamplerPickerExample
