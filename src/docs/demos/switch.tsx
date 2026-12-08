import { useState } from "react"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SwitchDemo() {
  const [mirror, setMirror] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Switch
        id="demo-switch"
        checked={mirror}
        onCheckedChange={(value) => setMirror(value === true)}
      />
      <Label htmlFor="demo-switch" className="font-normal">
        Mirror mode
      </Label>
    </div>
  )
}
