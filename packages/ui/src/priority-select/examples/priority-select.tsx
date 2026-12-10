import * as React from "react"

import { PrioritySelect } from "@kumi/ui/priority-select"

export default function PrioritySelectExample() {
  const [value, setValue] = React.useState<string | null>("high")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <PrioritySelect
        label="Issue priority"
        value={value}
        onValueChange={setValue}
      />
      <PrioritySelect
        label="Secondary priority"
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
