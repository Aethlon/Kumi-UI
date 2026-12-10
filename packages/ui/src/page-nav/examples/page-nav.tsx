import * as React from "react"

import { PageNav, type PageNavItem } from "@kumi/ui/page-nav"

const ITEMS: PageNavItem[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "runs", label: "Runs", href: "#runs", badge: "12" },
  { id: "agents", label: "Agents", href: "#agents" },
  { id: "settings", label: "Settings", href: "#settings", disabled: true },
]

export default function PageNavDemo() {
  const [current, setCurrent] = React.useState("overview")
  return (
    <div className="flex max-w-full flex-col gap-3">
      <PageNav items={ITEMS} activeId={current} onNavigate={(item) => setCurrent(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        CURRENT / {current.toUpperCase()}
      </p>
    </div>
  )
}
