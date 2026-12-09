import * as React from "react"

import { StylePicker } from "@kumi/ui/style-picker"
import { Switch } from "@kumi/ui/switch"
import { Badge } from "@kumi/ui/badge"

function StylePickerExample() {
  const [style, setStyle] = React.useState("photographic")
  const [disabled, setDisabled] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <StylePicker value={style} onValueChange={setStyle} disabled={disabled} />
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-normal text-foreground">
          <Switch checked={disabled} onCheckedChange={setDisabled} aria-label="Disable style picker" />
          Disabled
        </label>
        <Badge variant="outline" className="font-dotmatrix uppercase">Style · {style}</Badge>
      </div>
    </div>
  )
}

export { StylePickerExample }
export default StylePickerExample
