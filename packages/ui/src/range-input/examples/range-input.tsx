import * as React from "react"

import { RangeInput } from "@kumi/ui/range-input"
import { Badge } from "@kumi/ui/badge"

export default function RangeInputDemo() {
  const [value, setValue] = React.useState(42)
  return (
    <div className="grid w-full max-w-md gap-3">
      <RangeInput label="Threshold" value={value} onValueChange={setValue} min={0} max={100} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {value}
        </Badge>
      </p>
      <RangeInput label="Disabled" defaultValue={10} disabled />
    </div>
  )
}
