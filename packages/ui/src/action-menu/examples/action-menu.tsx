import * as React from "react"

import { ActionMenu } from "@kumi/ui/action-menu"

export default function ActionMenuDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-border/35 bg-card px-3 py-2">
        <span className="min-w-0 truncate text-sm font-normal text-foreground">
          Relay <span className="font-dotmatrix text-xs text-muted-foreground">RELAY-0420</span>
        </span>
        <ActionMenu onSelect={(id, item) => setLast(item.destructive ? `${id} (destructive)` : id)} />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
