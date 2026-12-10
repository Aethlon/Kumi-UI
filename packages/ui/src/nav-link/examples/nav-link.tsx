import * as React from "react"
import { Compass, House } from "@phosphor-icons/react"

import { NavLink } from "@kumi/ui/nav-link"

const routes = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components" },
  { id: "agents", label: "Agents", href: "/agents" },
]

export default function NavLinkDemo() {
  const [current, setCurrent] = React.useState("docs")

  return (
    <div className="grid w-full max-w-md gap-4">
      <nav aria-label="Demo" className="flex flex-wrap items-center gap-1">
        {routes.map((route) => (
          <NavLink
            key={route.id}
            href={route.href}
            active={route.id === current}
            icon={route.id === "home" ? <House weight="light" /> : undefined}
            onClick={(event) => {
              event.preventDefault()
              setCurrent(route.id)
            }}
          >
            {route.label}
          </NavLink>
        ))}
      </nav>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ROUTE / {current.toUpperCase()} · ARIA-CURRENT ON ACTIVE LINK
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <NavLink href="/guides" variant="underline" icon={<Compass weight="light" />}>
          Guides
        </NavLink>
        <NavLink href="https://example.com" external variant="underline">
          Example
        </NavLink>
        <NavLink href="/soon" disabled variant="underline">
          Soon
        </NavLink>
      </div>
    </div>
  )
}
