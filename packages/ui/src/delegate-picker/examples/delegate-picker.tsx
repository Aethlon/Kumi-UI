import * as React from "react"

import { DelegatePicker, type DelegatePickerAgent } from "@kumi/ui/delegate-picker"

const AGENTS: DelegatePickerAgent[] = [
  { id: "builder", name: "Builder", role: "Implementation", description: "Writes and refactors code", status: "running" },
  { id: "reviewer", name: "Reviewer", role: "Validation", description: "Checks diffs and tests", status: "idle" },
  { id: "scribe", name: "Scribe", role: "Docs", description: "Writes guides and changelogs", status: "done" },
  { id: "scout", name: "Scout", role: "Research", description: "Busy on a long sweep", status: "running", available: false },
]

export default function DelegatePickerExample() {
  const [selected, setSelected] = React.useState<DelegatePickerAgent>(AGENTS[0] as DelegatePickerAgent)

  return (
    <div className="flex w-full flex-col gap-3">
      <DelegatePicker agents={AGENTS} value={selected.id} onChange={setSelected} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        DELEGATE / {selected.name.toUpperCase()} · {selected.role.toUpperCase()}
      </p>
    </div>
  )
}
