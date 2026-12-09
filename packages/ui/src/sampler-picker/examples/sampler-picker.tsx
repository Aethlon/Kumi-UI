import * as React from "react"

import { SamplerPicker } from "@kumi/ui/sampler-picker"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  disabled: boolean
}

function SamplerPickerExample() {
  const v = useDemoValues<Values>("sampler-picker")
  const [sampler, setSampler] = React.useState("dpm2m-karras")

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <SamplerPicker
        value={sampler}
        onValueChange={setSampler}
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
