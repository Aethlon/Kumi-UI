import * as React from "react"

import { PopoverPanel } from "@kumi/ui/popover-panel"
import { Button } from "@kumi/ui/button"

export default function PopoverPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <PopoverPanel
        triggerLabel="Share relay"
        title="Relay link"
        description="Anyone with this link can open the relay console."
        footer={<Button size="sm" onClick={() => setLast("copied")}>Copy link</Button>}
      >
        <p>Share access stays scoped to this workspace.</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">kumi.example/r/relay-0420</p>
      </PopoverPanel>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
