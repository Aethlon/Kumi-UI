import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"

import { FieldLabel } from "@kumi/ui/field-label"

export function FieldLabelExample() {
  const [mode, setMode] = React.useState<"required" | "optional" | "plain">("required")
  const [value, setValue] = React.useState("")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel
          htmlFor="field-label-name"
          required={mode === "required"}
          optional={mode === "optional"}
        >
          Full name
        </FieldLabel>
        <Input
          id="field-label-name"
          value={value}
          aria-required={mode === "required" || undefined}
          placeholder="Ada Lovelace"
          onChange={(event) => setValue(event.target.value)}
        />
        <p className="font-dotmatrix text-xs text-muted-foreground">
          linked via htmlFor · {value.length} chars typed
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={mode === "required" ? "default" : "outline"} onClick={() => setMode("required")}>
          Required
        </Button>
        <Button type="button" size="sm" variant={mode === "optional" ? "default" : "outline"} onClick={() => setMode("optional")}>
          Optional
        </Button>
        <Button type="button" size="sm" variant={mode === "plain" ? "default" : "outline"} onClick={() => setMode("plain")}>
          Plain
        </Button>
      </div>
    </div>
  )
}

export default FieldLabelExample
