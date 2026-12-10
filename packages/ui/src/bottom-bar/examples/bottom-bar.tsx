import * as React from "react"
import { Bell, Gear, House, MagnifyingGlass } from "@phosphor-icons/react"

import { BottomBar, BottomBarItem } from "@kumi/ui/bottom-bar"

const ITEMS = [
  { id: "home", label: "Home", icon: <House size={20} weight="light" aria-hidden /> },
  {
    id: "search",
    label: "Search",
    icon: <MagnifyingGlass size={20} weight="light" aria-hidden />,
  },
  { id: "alerts", label: "Alerts", icon: <Bell size={20} weight="light" aria-hidden /> },
  { id: "settings", label: "Settings", icon: <Gear size={20} weight="light" aria-hidden /> },
] as const

export function BottomBarExample() {
  const [active, setActive] = React.useState<string>("home")

  return (
    <div className="w-full min-w-0">
      <div className="flex h-40 items-end justify-center pb-4">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          ACTIVE / {active.toUpperCase()}
        </p>
      </div>
      <BottomBar position="static" className="rounded-none">
        {ITEMS.map((item) => (
          <BottomBarItem
            key={item.id}
            href={`#${item.id}`}
            active={item.id === active}
            onClick={(event) => {
              event.preventDefault()
              setActive(item.id)
            }}
          >
            {item.icon}
            {item.label}
          </BottomBarItem>
        ))}
      </BottomBar>
    </div>
  )
}

export default BottomBarExample
