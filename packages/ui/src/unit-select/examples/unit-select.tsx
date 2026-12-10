import * as React from "react"

import { UnitSelect } from "@kumi/ui/unit-select"

export default function UnitSelectExample() {
  const [value, setValue] = React.useState<string | null>("kg")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <UnitSelect
        label="Weight unit"
        value={value}
        onValueChange={setValue}
      />
      <UnitSelect
        label="Secondary unit"
        placeholder="Pick one"
        value={second}
        onValueChange={setSecond}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {(value ?? "NONE").toUpperCase()} · SECOND / {(second ?? "NONE").toUpperCase()}
      </p>
    </div>
  )
}
