import * as React from "react"

import { KebabMenu } from "@kumi/ui/kebab-menu"

export default function KebabMenuDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-border/35 bg-card px-3 py-2">
        <span className="min-w-0 truncate text-sm font-normal text-foreground">
          Relay <span className="font-dotmatrix text-xs text-muted-foreground">RELAY-0420</span>
        </span>
        <KebabMenu onSelect={(id) => setLast(id)} />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
