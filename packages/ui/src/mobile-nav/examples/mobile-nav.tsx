import * as React from "react"
import { Bell, Gear, House, Pulse } from "@phosphor-icons/react"

import { Button } from "../../button/button"
import { MobileNav, type MobileNavItem } from "@kumi/ui/mobile-nav"

const items: MobileNavItem[] = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  { id: "runs", label: "Runs", href: "/runs", icon: <Pulse weight="light" /> },
  {
    id: "inbox",
    label: "Inbox",
    href: "/inbox",
    icon: <Bell weight="light" />,
    badge: 3,
  },
  { id: "settings", label: "Settings", href: "/settings", icon: <Gear weight="light" /> },
]

export function MobileNavExample() {
  const [current, setCurrent] = React.useState("runs")
  const [variant, setVariant] = React.useState<"bar" | "floating">("floating")

  return (
    <div className="grid w-full max-w-md gap-3">
      <MobileNav
        items={items}
        variant={variant}
        fixed={false}
        collapse={false}
        activeId={current}
        onNavigate={(item, event) => {
          event.preventDefault()
          setCurrent(item.id)
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={variant === "bar" ? "secondary" : "ghost"}
          size="sm"
          aria-pressed={variant === "bar"}
          onClick={() => setVariant("bar")}
        >
          Bar
        </Button>
        <Button
          variant={variant === "floating" ? "secondary" : "ghost"}
          size="sm"
          aria-pressed={variant === "floating"}
          onClick={() => setVariant("floating")}
        >
          Floating
        </Button>
        <span className="font-dotmatrix text-xs font-normal text-muted-foreground">
          ACTIVE / {current.toUpperCase()} · DEFAULT HIDES AT MD+
        </span>
      </div>
    </div>
  )
}

export default MobileNavExample
