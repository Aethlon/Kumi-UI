import * as React from "react"

import { ColorSwatchPicker } from "@kumi/ui/color-swatch-picker"
import { Badge } from "@kumi/ui/badge"

export default function ColorSwatchPickerDemo() {
  const [color, setColor] = React.useState("rx-emerald")
  return (
    <div className="grid w-full max-w-md gap-3">
      <ColorSwatchPicker label="Accent color" value={color} onValueChange={setColor} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {color}
        </Badge>
      </p>
      <ColorSwatchPicker label="Disabled" defaultValue="brand" disabled />
    </div>
  )
}
