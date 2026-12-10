import * as React from "react"

import { JsonEditor } from "@kumi/ui/json-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const BROKEN = '{\n  "name": "run,\n  "retries": 3,\n}'

export default function JsonEditorDemo() {
  const [text, setText] = React.useState(BROKEN)
  const [status, setStatus] = React.useState<string>("not checked")
  return (
    <div className="grid w-full max-w-lg gap-3">
      <JsonEditor
        label="Run config"
        value={text}
        onValueChange={setText}
        onValidate={(result) => setStatus(result.valid ? "valid" : "invalid")}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setText('{"name":"run","retries":3}')}>
          Load compact JSON
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Last check
          <Badge variant="secondary" className="font-dotmatrix">
            {status}
          </Badge>
        </span>
      </div>
    </div>
  )
}
