import * as React from "react"

import { StatusSelect } from "@kumi/ui/status-select"

export default function StatusSelectExample() {
  const [value, setValue] = React.useState<string | null>("running")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <StatusSelect
        label="Run status"
        value={value}
        onValueChange={setValue}
      />
      <StatusSelect
        label="Secondary status"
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
