import * as React from "react"

import { HeaderNav, type HeaderNavItem } from "@kumi/ui/header-nav"

const items: HeaderNavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components", badge: 12 },
  { id: "agents", label: "Agents", href: "/agents" },
]

export default function HeaderNavDemo() {
  const [current, setCurrent] = React.useState("docs")

  return (
    <div className="grid gap-3">
      <HeaderNav
        items={items}
        activeId={current}
        collapse={false}
        onNavigate={(item, event) => {
          event.preventDefault()
          setCurrent(item.id)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {current.toUpperCase()} · LINKS COLLAPSE BELOW MD BY DEFAULT
      </p>
    </div>
  )
}
