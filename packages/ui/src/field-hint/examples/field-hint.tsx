import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FieldHint } from "@kumi/ui/field-hint"

export function FieldHintExample() {
  const [showHint, setShowHint] = React.useState(true)
  const [value, setValue] = React.useState("")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="field-hint-username" optional>
          Username
        </FieldLabel>
        <Input
          id="field-hint-username"
          value={value}
          aria-describedby={showHint ? "field-hint-username-hint" : undefined}
          onChange={(event) => setValue(event.target.value)}
        />
        <FieldHint id="field-hint-username-hint">
          {showHint ? "3–20 characters, letters and numbers only." : null}
        </FieldHint>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          describedby={showHint ? "field-hint-username-hint" : "—"} · {value.length}/20
        </p>
      </div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className="w-fit"
        onClick={() => setShowHint((current) => !current)}
      >
        {showHint ? "Hide hint" : "Show hint"}
      </Button>
    </div>
  )
}

export default FieldHintExample
