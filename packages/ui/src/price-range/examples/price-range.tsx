import * as React from "react"

import { PriceRange } from "../price-range"

export default function PriceRangeExample() {
  const [range, setRange] = React.useState({ min: 25, max: 250 })
  return (
    <div className="grid w-full max-w-sm gap-3">
      <PriceRange value={range} maxLimit={500} step={5} onValueChange={setRange} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        FILTER: ${range.min} – ${range.max}
      </p>
    </div>
  )
}
