import * as React from "react"

import { UpscaleButton } from "@kumi/ui/upscale-button"
import { Button } from "@kumi/ui/button"
import { Switch } from "@kumi/ui/switch"

function UpscaleButtonExample() {
  const [last, setLast] = React.useState("")
  const [disabled, setDisabled] = React.useState(false)
  const [source, setSource] = React.useState(1024)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <UpscaleButton sourceSize={source} disabled={disabled} onUpscale={(scale) => setLast(`Upscaled ${scale}× → ${source * scale}px`)} />
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={disabled} onCheckedChange={setDisabled} aria-label="Disable upscale button" />
          Disabled
        </label>
        <Button type="button" size="sm" variant="secondary" onClick={() => setSource((s) => (s === 1024 ? 512 : 1024))}>
          Source {source}px
        </Button>
      </div>
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {last ? last.toUpperCase() : "OPEN THE POPOVER, PICK 2× OR 4× — WATCH IT WORK"}
      </p>
    </div>
  )
}

export { UpscaleButtonExample }
export default UpscaleButtonExample
