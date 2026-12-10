import * as React from "react"

import { TimezoneSelect } from "@kumi/ui/timezone-select"

export default function TimezoneSelectExample() {
  const [value, setValue] = React.useState<string | null>("Asia/Kolkata")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <TimezoneSelect
        label="Scheduling timezone"
        value={value}
        onValueChange={setValue}
      />
      <TimezoneSelect
        label="Secondary timezone"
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
