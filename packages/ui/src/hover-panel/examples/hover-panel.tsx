import * as React from "react"

import { HoverPanel } from "@kumi/ui/hover-panel"

export default function HoverPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <HoverPanel
        triggerLabel="@maya"
        title="Maya Chen"
        description="Relay operator, EU shard"
        actionLabel="Follow"
        onAction={() => setLast("followed")}
        meta={[{ label: "Role", value: "OPERATOR" }, { label: "Joined", value: "2026-01-12" }]}
      >
        <p>Hover the handle to preview Maya without leaving the thread.</p>
      </HoverPanel>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
