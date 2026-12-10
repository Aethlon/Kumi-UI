import * as React from "react"

import { ContextPanel } from "@kumi/ui/context-panel"

export default function ContextPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <ContextPanel onAction={(id) => setLast(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
