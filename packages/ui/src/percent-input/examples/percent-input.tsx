import * as React from "react"

import { PercentInput } from "@kumi/ui/percent-input"

export default function PercentInputDemo() {
  const [value, setValue] = React.useState<number | null>(42.5)
  return (
    <div className="grid w-full max-w-sm gap-6">
      <PercentInput label="Discount" hint="Between 0% and 100%." value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        COMMITTED {value === null ? "—" : value + "%"} · FRACTION {value === null ? "—" : (value / 100).toFixed(4)}
      </p>
      <PercentInput label="Overflow" defaultValue={140} error="Enter a value between 0% and 100%." />
      <PercentInput label="Locked rate" defaultValue={15} disabled />
    </div>
  )
}
