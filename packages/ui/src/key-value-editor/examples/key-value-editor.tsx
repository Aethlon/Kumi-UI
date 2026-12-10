import * as React from "react"

import { KeyValueEditor, type KeyValueEntry } from "@kumi/ui/key-value-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function KeyValueEditorDemo() {
  const [entries, setEntries] = React.useState<KeyValueEntry[]>([
    { id: "env-1", key: "APP_ENV", value: "staging" },
    { id: "env-2", key: "LOG_LEVEL", value: "info" },
  ])
  const [disabled, setDisabled] = React.useState(false)
  const filled = entries.filter((entry) => entry.key.trim() !== "").length
  return (
    <div className="grid w-full max-w-lg gap-3">
      <KeyValueEditor label="Environment" value={entries} onValueChange={setEntries} disabled={disabled} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable pairs" : "Disable pairs"}
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Filled
          <Badge variant="secondary" className="font-dotmatrix">
            {filled}
          </Badge>
        </span>
      </div>
    </div>
  )
}
