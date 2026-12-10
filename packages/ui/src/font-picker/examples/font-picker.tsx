import * as React from "react"

import { FontPicker } from "@kumi/ui/font-picker"
import { Badge } from "@kumi/ui/badge"

export default function FontPickerDemo() {
  const [font, setFont] = React.useState("serif")
  return (
    <div className="grid w-full max-w-md gap-3">
      <FontPicker label="Typeface" value={font} onValueChange={setFont} previewText="Design telemetry for calm systems." />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected <Badge variant="secondary" className="font-dotmatrix">{font}</Badge>
      </p>
      <FontPicker label="Disabled" defaultValue="mono" disabled previewText="Unavailable while disabled." />
    </div>
  )
}
