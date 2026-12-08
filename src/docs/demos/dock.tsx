import { Bell, Gear, House, MagnifyingGlass } from "@phosphor-icons/react"

import { Dock } from "@/components/ui/dock"

export default function DockDemo() {
  return (
    <Dock
      items={[
        { id: "home", label: "Home", icon: <House size={20} weight="light" /> },
        { id: "search", label: "Search runs", icon: <MagnifyingGlass size={20} weight="light" /> },
        { id: "alerts", label: "Alerts", icon: <Bell size={20} weight="light" /> },
        { id: "settings", label: "Settings", icon: <Gear size={20} weight="light" /> },
      ]}
    />
  )
}
