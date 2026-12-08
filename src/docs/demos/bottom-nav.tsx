import { Gear, House, Pulse, User } from "@phosphor-icons/react"

import { BottomNav } from "@/components/ui/bottom-nav"

export default function BottomNavDemo() {
  return (
    <BottomNav
      defaultValue="runs"
      items={[
        { id: "home", label: "Home", icon: <House weight="light" /> },
        { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
        { id: "profile", label: "Profile", icon: <User weight="light" /> },
        { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
      ]}
    />
  )
}
