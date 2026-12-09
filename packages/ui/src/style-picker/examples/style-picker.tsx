import * as React from "react"

import { StylePicker } from "@kumi/ui/style-picker"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  disabled: boolean
}

function StylePickerExample() {
  const v = useDemoValues<Values>("style-picker")
  const [style, setStyle] = React.useState("photographic")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <StylePicker
        value={style}
        onValueChange={setStyle}
        variant={v.variant}
        disabled={v.disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-dotmatrix uppercase">Style · {style}</Badge>
      </div>
    </div>
  )
}

export { StylePickerExample }
export default StylePickerExample
