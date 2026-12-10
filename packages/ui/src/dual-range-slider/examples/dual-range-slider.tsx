import * as React from "react"

import { DualRangeSlider } from "@kumi/ui/dual-range-slider"
import { Badge } from "@kumi/ui/badge"

export default function DualRangeSliderDemo() {
  const [range, setRange] = React.useState<[number, number]>([20, 80])
  return (
    <div className="grid w-full max-w-md gap-3">
      <DualRangeSlider label="Price range" value={range} onValueChange={setRange} min={0} max={200} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {range[0]} – {range[1]}
        </Badge>
      </p>
      <DualRangeSlider label="Disabled" defaultValue={[10, 40]} disabled />
    </div>
  )
}
