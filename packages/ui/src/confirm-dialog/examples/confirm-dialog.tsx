import * as React from "react"

import { ConfirmDialog } from "@kumi/ui/confirm-dialog"

export default function ConfirmDialogExample() {
  const [result, setResult] = React.useState<string | null>(null)

  return (
    <div className="grid justify-items-start gap-3">
      <ConfirmDialog
        title="Delete relay?"
        description="This permanently removes RELAY-0420 and all of its telemetry. This action cannot be undone."
        meta="REL-0420 / irreversible"
        confirmLabel="Delete relay"
        onConfirm={() => setResult("Relay deleted")}
        onCancel={() => setResult("Delete cancelled")}
        onOpenChange={(open) => {
          if (open) setResult(null)
        }}
      />
      {result ? (
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {result}
        </p>
      ) : null}
    </div>
  )
}
