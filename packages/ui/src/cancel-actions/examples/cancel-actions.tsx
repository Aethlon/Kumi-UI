import * as React from "react"

import { CancelActions } from "@kumi/ui/cancel-actions"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function CancelActionsDemo() {
  const [outcome, setOutcome] = React.useState("Editing in progress")
  const [disabled, setDisabled] = React.useState(false)
  const [discards, setDiscards] = React.useState(0)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <CancelActions
        cancelLabel="Keep editing"
        discardLabel="Discard draft"
        status={outcome}
        disabled={disabled}
        onCancel={() => setOutcome("Cancelled — edits kept in this demo")}
        onDiscard={() => {
          setOutcome("Draft discarded")
          setDiscards((value) => value + 1)
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable actions" : "Disable actions"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setOutcome("Editing in progress")}>
          Reset demo
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Discarded
          <Badge variant="secondary" className="font-dotmatrix">
            {discards}
          </Badge>
        </span>
      </div>
      <p className="text-xs font-normal text-muted-foreground">Discard arms on the first press and only fires on the confirming press.</p>
    </div>
  )
}
