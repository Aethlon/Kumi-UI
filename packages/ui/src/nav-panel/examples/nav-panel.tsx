import * as React from "react"
import { Bell, Folder, House } from "@phosphor-icons/react"

import { NavItem } from "@kumi/ui/nav-item"
import { NavPanel } from "@kumi/ui/nav-panel"

const items = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  { id: "inbox", label: "Inbox", href: "/inbox", icon: <Bell weight="light" />, badge: 3 },
  { id: "files", label: "Files", href: "/files", icon: <Folder weight="light" /> },
]

export default function NavPanelDemo() {
  const [current, setCurrent] = React.useState("home")

  return (
    <NavPanel
      title="Workspace"
      description="Acme product"
      actions={<span className="font-dotmatrix text-xs text-muted-foreground">WS-01</span>}
      footer={
        <a
          href="/settings"
          className="text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          onClick={(event) => event.preventDefault()}
        >
          Workspace settings
        </a>
      }
      className="w-full max-w-xs"
    >
      <ul className="grid gap-1" aria-label="Workspace">
        {items.map((item) => (
          <li key={item.id}>
            <NavItem
              href={item.href}
              icon={item.icon}
              badge={item.badge}
              active={item.id === current}
              onClick={(event) => {
                event.preventDefault()
                setCurrent(item.id)
              }}
            >
              {item.label}
            </NavItem>
          </li>
        ))}
      </ul>
    </NavPanel>
  )
}
