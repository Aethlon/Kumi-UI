import * as React from "react"
import { Bell, Folder, House } from "@phosphor-icons/react"

import { Badge } from "../../badge/badge"
import { NavItem } from "../../nav-item/nav-item"
import { NavSection } from "@kumi/ui/nav-section"

const library = [
  { id: "files", label: "Files", href: "/files", icon: <Folder weight="light" /> },
  { id: "shared", label: "Shared", href: "/shared", badge: 2 },
  { id: "archived", label: "Archived", href: "/archived" },
]

const workspace = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  { id: "inbox", label: "Inbox", href: "/inbox", icon: <Bell weight="light" />, badge: 3 },
]

export function NavSectionExample() {
  const [current, setCurrent] = React.useState("shared")

  function renderItem(item: (typeof library)[number] | (typeof workspace)[number]) {
    return (
      <NavItem
        key={item.id}
        href={item.href}
        icon={"icon" in item ? item.icon : undefined}
        badge={"badge" in item ? item.badge : undefined}
        active={item.id === current}
        onClick={(event) => {
          event.preventDefault()
          setCurrent(item.id)
        }}
      >
        {item.label}
      </NavItem>
    )
  }

  return (
    <div className="grid w-full max-w-xs gap-5">
      <NavSection
        label="Library"
        description="Shared drive files"
        action={<Badge variant="secondary">{library.length}</Badge>}
      >
        {library.map(renderItem)}
      </NavSection>
      <NavSection variant="bordered" label="Workspace">
        {workspace.map(renderItem)}
      </NavSection>
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground">
        ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}

export default NavSectionExample
