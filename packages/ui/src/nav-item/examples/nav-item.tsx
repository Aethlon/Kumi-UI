import * as React from "react"
import { Bell, Folder, Gear, House } from "@phosphor-icons/react"

import { NavItem } from "@kumi/ui/nav-item"

const items = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  {
    id: "inbox",
    label: "Inbox",
    href: "/inbox",
    icon: <Bell weight="light" />,
    badge: 3,
    description: "3 unread conversations",
  },
  {
    id: "files",
    label: "Files",
    href: "/files",
    icon: <Folder weight="light" />,
    description: "Shared drive",
  },
  { id: "settings", label: "Settings", href: "/settings", icon: <Gear weight="light" /> },
]

export default function NavItemDemo() {
  const [current, setCurrent] = React.useState("inbox")

  return (
    <div className="grid w-full max-w-xs gap-3">
      <ul className="grid gap-1" aria-label="Demo">
        {items.map((item) => (
          <li key={item.id}>
            <NavItem
              href={item.href}
              icon={item.icon}
              badge={item.badge}
              description={item.description}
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
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}
