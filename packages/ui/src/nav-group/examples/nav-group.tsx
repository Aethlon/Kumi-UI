import * as React from "react"
import { Folder } from "@phosphor-icons/react"

import { NavGroup } from "@kumi/ui/nav-group"
import { NavItem } from "@kumi/ui/nav-item"

const library = [
  { id: "files", label: "Files", href: "/files" },
  { id: "shared", label: "Shared", href: "/shared", badge: 2 },
  { id: "archived", label: "Archived", href: "/archived" },
]

export default function NavGroupDemo() {
  const [current, setCurrent] = React.useState("files")

  return (
    <div className="grid w-full max-w-xs gap-1">
      <NavGroup label="Library" icon={<Folder weight="light" />} badge={library.length} defaultOpen>
        <ul className="grid gap-1" aria-label="Library">
          {library.map((item) => (
            <li key={item.id}>
              <NavItem
                href={item.href}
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
      </NavGroup>
      <NavGroup label="Trash" badge={0}>
        <p className="px-2.5 py-1 text-xs font-normal text-muted-foreground">Nothing here.</p>
      </NavGroup>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {current.toUpperCase()} · GROUPS COLLAPSE INDEPENDENTLY
      </p>
    </div>
  )
}
