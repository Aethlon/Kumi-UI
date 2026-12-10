import * as React from "react"

import { AssigneeSelect } from "@kumi/ui/assignee-select"

export default function AssigneeSelectExample() {
  const [value, setValue] = React.useState<string | null>("ava-chen")
  const [second, setSecond] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-sm gap-5">
      <AssigneeSelect
        label="Assignee"
        value={value}
        onValueChange={setValue}
      />
      <AssigneeSelect
        label="Secondary assignee"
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
