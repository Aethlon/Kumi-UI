import * as React from "react"

import { ListEditor } from "@kumi/ui/list-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function ListEditorDemo() {
  const [items, setItems] = React.useState<string[]>(["Design review", "Wire telemetry", "Ship"])
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <ListEditor label="Runbook steps" value={items} onValueChange={setItems} disabled={disabled} addLabel="Add step" itemPlaceholder="Step description" />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable list" : "Disable list"}
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Order
          <Badge variant="secondary" className="font-dotmatrix">
            {items.filter(Boolean).join(" / ") || "empty"}
          </Badge>
        </span>
      </div>
    </div>
  )
}
