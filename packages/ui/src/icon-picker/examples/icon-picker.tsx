import * as React from "react"

import { IconPicker } from "@kumi/ui/icon-picker"
import { Badge } from "@kumi/ui/badge"

export default function IconPickerDemo() {
  const [icon, setIcon] = React.useState("star")
  return (
    <div className="grid w-full max-w-md gap-3">
      <IconPicker label="Pick an icon" value={icon} onValueChange={setIcon} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {icon}
        </Badge>
      </p>
      <IconPicker label="Disabled" defaultValue="bell" disabled />
    </div>
  )
}
