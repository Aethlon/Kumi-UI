import * as React from "react"

import { AnchorNav, type AnchorNavItem } from "@kumi/ui/anchor-nav"

const ITEMS: AnchorNavItem[] = [
  { id: "summary", label: "Summary" },
  { id: "details", label: "Details" },
  { id: "comments", label: "Comments" },
]

export default function AnchorNavDemo() {
  const [current, setCurrent] = React.useState("summary")
  return (
    <div className="flex max-w-full flex-col gap-3">
      <AnchorNav items={ITEMS} variant="panel" activeId={current} onSelect={(item) => setCurrent(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ANCHOR / #{current}
      </p>
    </div>
  )
}
