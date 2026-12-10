import * as React from "react"

import { Button } from "../../button/button"
import { NavItem } from "../../nav-item/nav-item"
import { NavDivider } from "@kumi/ui/nav-divider"

const aligns = ["start", "center", "end"] as const
type Align = (typeof aligns)[number]

export function NavDividerExample() {
  const [align, setAlign] = React.useState<Align>("center")
  const [current, setCurrent] = React.useState("home")

  return (
    <div className="grid w-full max-w-xs gap-4">
      <nav aria-label="Demo" className="grid gap-1">
        <NavItem
          href="/"
          active={current === "home"}
          onClick={(event) => {
            event.preventDefault()
            setCurrent("home")
          }}
        >
          Home
        </NavItem>
        <NavDivider label="Workspace" labelAlign={align} className="my-1" />
        <NavItem
          href="/inbox"
          badge={3}
          active={current === "inbox"}
          onClick={(event) => {
            event.preventDefault()
            setCurrent("inbox")
          }}
        >
          Inbox
        </NavItem>
        <NavDivider label="OR" />
        <NavItem
          href="/settings"
          active={current === "settings"}
          onClick={(event) => {
            event.preventDefault()
            setCurrent("settings")
          }}
        >
          Settings
        </NavItem>
      </nav>
      <div className="flex items-center gap-2">
        {aligns.map((value) => (
          <Button
            key={value}
            variant={align === value ? "secondary" : "ghost"}
            size="sm"
            aria-pressed={align === value}
            onClick={() => setAlign(value)}
          >
            {value}
          </Button>
        ))}
        <span className="font-dotmatrix text-xs font-normal text-muted-foreground">
          ALIGN / {align.toUpperCase()}
        </span>
      </div>
      <div className="flex h-8 items-center gap-3 text-sm font-normal text-muted-foreground">
        <span>Inline</span>
        <NavDivider orientation="vertical" />
        <span>Vertical rule</span>
      </div>
    </div>
  )
}

export default NavDividerExample
