import * as React from "react"

import { UpscaleButton } from "@kumi/ui/upscale-button"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  sourceSize: "512" | "1024" | "2048"
  disabled: boolean
}

function UpscaleButtonExample() {
  const v = useDemoValues<Values>("upscale-button")
  const [last, setLast] = React.useState("")
  const source = Number(v.sourceSize || "1024")

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-3">
      <UpscaleButton
        sourceSize={source}
        disabled={v.disabled}
        onUpscale={(scale) => setLast(`Upscaled ${scale}× → ${source * scale}px`)}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {last ? last.toUpperCase() : `SOURCE ${source}PX · OPEN POPOVER AND PICK 2× OR 4×`}
      </p>
    </div>
  )
}

export { UpscaleButtonExample }
export default UpscaleButtonExample
