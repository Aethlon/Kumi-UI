import * as React from "react"

import { JumpNav, type JumpNavItem } from "@kumi/ui/jump-nav"

const ITEMS: JumpNavItem[] = [
  { id: "overview", label: "Overview", href: "/overview" },
  { id: "runs", label: "Runs", href: "/runs" },
  { id: "agents", label: "Agents", href: "/agents" },
  { id: "billing", label: "Billing", href: "/billing", disabled: true },
]

export default function JumpNavDemo() {
  const [target, setTarget] = React.useState("Runs")
  return (
    <div className="flex flex-col gap-3">
      <JumpNav items={ITEMS} defaultValue="runs" onJump={(item) => setTarget(item.label)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        DESTINATION / {target.toUpperCase()}
      </p>
    </div>
  )
}
