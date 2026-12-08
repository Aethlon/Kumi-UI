import { useState } from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function CheckboxDemo() {
  const [checked, setChecked] = useState(true)

  return (
    <div className="flex items-center gap-3">
      <Checkbox
        id="demo-checkbox"
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
      />
      <Label htmlFor="demo-checkbox" className="font-normal">
        Enable telemetry
      </Label>
    </div>
  )
}
