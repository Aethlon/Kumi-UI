import * as React from "react"

import { MenuPanel } from "@kumi/ui/menu-panel"

export default function MenuPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <MenuPanel triggerLabel="Relay actions" onSelect={(id) => setLast(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
