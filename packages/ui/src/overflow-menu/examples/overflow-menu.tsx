import * as React from "react"

import { OverflowMenu } from "@kumi/ui/overflow-menu"

export default function OverflowMenuDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <OverflowMenu onSelect={(id) => setLast(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
