import * as React from "react"

import { NavList } from "@kumi/ui/nav-list"
import { NavItem } from "@kumi/ui/nav-item"

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components" },
  { id: "agents", label: "Agents", href: "/agents" },
]

export default function NavListDemo() {
  const [current, setCurrent] = React.useState("docs")
  const [orientation, setOrientation] = React.useState<"vertical" | "horizontal">(
    "vertical",
  )

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center gap-2">
        {(["vertical", "horizontal"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setOrientation(value)}
            aria-pressed={orientation === value}
            className={
              orientation === value
                ? "rounded-lg bg-muted px-2.5 py-1 text-xs font-normal text-brand outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                : "rounded-lg px-2.5 py-1 text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            }
          >
            {value}
          </button>
        ))}
      </div>
      <NavList label="Demo" orientation={orientation} className="min-w-0">
        {items.map((item) => (
          <li key={item.id} className={orientation === "horizontal" ? "w-auto" : undefined}>
            <NavItem
              href={item.href}
              active={item.id === current}
              className={orientation === "horizontal" ? "w-auto" : undefined}
              onClick={(event) => {
                event.preventDefault()
                setCurrent(item.id)
              }}
            >
              {item.label}
            </NavItem>
          </li>
        ))}
      </NavList>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ORIENTATION / {orientation.toUpperCase()} · ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}
