import * as React from "react"
import { Bell, Folder, Gear, House } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "../../avatar/avatar"
import { DrawerNav, type DrawerNavGroup } from "@kumi/ui/drawer-nav"

const groups: DrawerNavGroup[] = [
  {
    id: "workspace",
    label: "Workspace",
    links: [
      { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
      {
        id: "inbox",
        label: "Inbox",
        href: "/inbox",
        icon: <Bell weight="light" />,
        badge: 3,
        description: "3 unread conversations",
      },
      { id: "settings", label: "Settings", href: "/settings", icon: <Gear weight="light" /> },
    ],
  },
  {
    id: "library",
    label: "Library",
    icon: <Folder weight="light" />,
    badge: 3,
    links: [
      { id: "files", label: "Files", href: "/files" },
      { id: "shared", label: "Shared", href: "/shared", badge: 2 },
      { id: "archived", label: "Archived", href: "/archived" },
    ],
  },
]

export function DrawerNavExample() {
  const [current, setCurrent] = React.useState("inbox")

  return (
    <div className="grid w-full max-w-xs gap-3">
      <DrawerNav
        title="Acme"
        description="Workspace navigation"
        actions={
          <span className="font-dotmatrix text-xs font-normal text-muted-foreground">WS-01</span>
        }
        groups={groups}
        activeId={current}
        onNavigate={(link, event) => {
          event.preventDefault()
          setCurrent(link.id)
        }}
        footer={
          <div className="flex items-center gap-2.5">
            <Avatar size="sm">
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <span className="min-w-0">
              <span className="block truncate text-sm font-normal text-foreground">
                Maya Chen
              </span>
              <span className="block truncate font-dotmatrix text-xs font-normal text-muted-foreground">
                maya@acme.example
              </span>
            </span>
          </div>
        }
      />
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground">
        ACTIVE / {current.toUpperCase()} · GROUPS COLLAPSE AT 390PX DRAWER WIDTH
      </p>
    </div>
  )
}

export default DrawerNavExample
