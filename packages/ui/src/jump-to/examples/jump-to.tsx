import * as React from "react"

import { JumpTo, type JumpToItem } from "@kumi/ui/jump-to"

const ITEMS: JumpToItem[] = [
  { id: "billing", label: "Billing", href: "#billing" },
  { id: "team", label: "Team members", href: "#team" },
  { id: "api-keys", label: "API keys", href: "#api-keys" },
]

export default function JumpToDemo() {
  const [target, setTarget] = React.useState("billing")
  return (
    <div className="flex flex-col gap-3">
      <JumpTo
        label="Jump to setting"
        description="Changes apply immediately."
        items={ITEMS}
        value={target}
        onValueChange={(id) => setTarget(id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SETTING / {target.toUpperCase()}
      </p>
    </div>
  )
}
