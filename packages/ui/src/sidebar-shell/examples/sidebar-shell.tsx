import { useState } from "react"
import { Bell, Gear, ListBullets, Stack } from "@phosphor-icons/react"

import { SidebarShell } from "@kumi/ui/sidebar-shell"

const SECTIONS = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      {
        id: "overview",
        label: "Overview",
        icon: <Stack size={16} weight="light" aria-hidden />,
      },
      {
        id: "queue",
        label: "Queue",
        badge: "3",
        icon: <ListBullets size={16} weight="light" aria-hidden />,
      },
    ],
  },
  {
    id: "account",
    label: "Account",
    items: [
      {
        id: "alerts",
        label: "Alerts",
        badge: "12",
        icon: <Bell size={16} weight="light" aria-hidden />,
      },
      {
        id: "settings",
        label: "Settings",
        icon: <Gear size={16} weight="light" aria-hidden />,
      },
    ],
  },
]

export default function SidebarShellDemo() {
  const [active, setActive] = useState("overview")
  const current = SECTIONS.flatMap((section) => section.items).find(
    (item) => item.id === active,
  )

  return (
    <div className="w-full max-w-2xl">
      <SidebarShell
        sections={SECTIONS}
        activeId={active}
        onActiveChange={setActive}
        railVariant="inset"
        brandName="Kumi workspace"
        footer={
          <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Plan / Team
          </p>
        }
      >
        <p className="text-sm font-normal text-foreground">{current?.label} panel</p>
        <p className="mt-1 text-sm font-normal text-muted-foreground">
          Rail variants change the chrome only — inset here. Collapse the rail to
          keep icons while the main column takes the room.
        </p>
      </SidebarShell>
    </div>
  )
}
