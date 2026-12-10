import * as React from "react"
import { Bell, Compass, House, User } from "@phosphor-icons/react"

import { TabBar } from "@kumi/ui/tab-bar"

export default function TabBarExample() {
  const [value, setValue] = React.useState("home")

  return (
    <div className="flex w-full max-w-sm flex-col items-stretch gap-4">
      <TabBar
        value={value}
        onValueChange={setValue}
        items={[
          { id: "home", label: "Home", icon: <House weight="light" /> },
          { id: "explore", label: "Explore", icon: <Compass weight="light" /> },
          { id: "alerts", label: "Alerts", badge: 3, icon: <Bell weight="light" /> },
          { id: "profile", label: "Profile", icon: <User weight="light" /> },
        ]}
      />
      <p className="text-center font-dotmatrix text-xs text-muted-foreground tabular-nums">
        ACTIVE / {value.toUpperCase()}
      </p>
    </div>
  )
}

export { TabBarExample }
