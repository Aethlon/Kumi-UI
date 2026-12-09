import * as React from "react"

import { ModelPickerGen } from "@kumi/ui/model-picker-gen"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@kumi/ui/select"
import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  vramBudgetGb: number
  disabled: boolean
}

function ModelPickerGenExample() {
  const v = useDemoValues<Values>("model-picker-gen")
  const [model, setModel] = React.useState("illustrious-xl")
  const [budget, setBudget] = React.useState("8")
  const activeBudget = v.vramBudgetGb && v.vramBudgetGb !== 24 ? v.vramBudgetGb : Number(budget)

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-normal text-foreground">VRAM budget</span>
        <Select value={budget} onValueChange={(next) => { if (next) setBudget(next) }} disabled={v.disabled}>
          <SelectTrigger size="sm" aria-label="VRAM budget in gigabytes" className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="6">6 GB</SelectItem>
            <SelectItem value="8">8 GB</SelectItem>
            <SelectItem value="12">12 GB</SelectItem>
            <SelectItem value="24">24 GB</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <ModelPickerGen
        value={model}
        onValueChange={setModel}
        vramBudgetGb={activeBudget}
        disabled={v.disabled}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-dotmatrix uppercase">Model · {model}</Badge>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          BUDGET {activeBudget} GB
        </span>
      </div>
    </div>
  )
}

export { ModelPickerGenExample }
export default ModelPickerGenExample
