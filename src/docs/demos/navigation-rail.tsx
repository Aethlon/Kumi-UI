import { ChartLine, Gear, House, Pulse } from "@phosphor-icons/react"

import { NavigationRail } from "@/components/ui/navigation-rail"

export default function NavigationRailDemo() {
  return (
    <div className="flex gap-6">
      <NavigationRail
        defaultValue="runs"
        items={[
          { id: "home", label: "Home", icon: <House weight="light" /> },
          { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
          { id: "charts", label: "Charts", icon: <ChartLine weight="light" /> },
        ]}
      />
      <NavigationRail
        showLabels
        defaultValue="settings"
        items={[
          { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
          { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
        ]}
      />
    </div>
  )
}
