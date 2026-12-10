import * as React from "react"

import { QuickNav, type QuickNavItem } from "@kumi/ui/quick-nav"

const ITEMS: QuickNavItem[] = [
  { id: "today", label: "Today", href: "#today", shortcut: "1" },
  { id: "inbox", label: "Inbox", href: "#inbox", shortcut: "2" },
  { id: "reports", label: "Reports", href: "#reports", shortcut: "3" },
]

export default function QuickNavDemo() {
  const [current, setCurrent] = React.useState("today")
  return (
    <div className="flex max-w-full flex-col gap-3">
      <QuickNav items={ITEMS} activeId={current} onNavigate={(item) => setCurrent(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SHORTCUT / {current.toUpperCase()}
      </p>
    </div>
  )
}
