import { useEffect, useState } from "react"

import { Checkbox } from "@kumi/ui/checkbox"
import { Label } from "@kumi/ui/label"
import { useDemoValues } from "@kumi/ui/playground"

type CheckboxValues = { checked: boolean; disabled: boolean }

export default function CheckboxDemo() {
  const v = useDemoValues<CheckboxValues>("checkbox")
  const [checked, setChecked] = useState(v.checked)

  useEffect(() => {
    setChecked(v.checked)
  }, [v.checked])

  return (
    <div className="flex items-center gap-3">
      <Checkbox
        id="demo-checkbox"
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
        disabled={v.disabled}
      />
      <Label htmlFor="demo-checkbox" className="font-normal">
        Enable telemetry
      </Label>
    </div>
  )
}
