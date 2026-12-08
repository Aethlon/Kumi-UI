import { useEffect, useState } from "react"

import { Label } from "@kumi/ui/label"
import { Switch } from "@kumi/ui/switch"
import { useDemoValues } from "@kumi/ui/playground"

type SwitchValues = { checked: boolean; size: "default" | "sm" }

export default function SwitchDemo() {
  const v = useDemoValues<SwitchValues>("switch")
  const [checked, setChecked] = useState(v.checked)

  useEffect(() => {
    setChecked(v.checked)
  }, [v.checked])

  return (
    <div className="flex items-center gap-3">
      <Switch
        id="demo-switch"
        size={v.size}
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
      />
      <Label htmlFor="demo-switch" className="font-normal">
        Mirror mode
      </Label>
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {checked ? "ON" : "OFF"}
      </span>
    </div>
  )
}
