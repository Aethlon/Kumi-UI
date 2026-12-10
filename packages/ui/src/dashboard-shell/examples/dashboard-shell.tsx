import { useState } from "react"
import { Bell, ListBullets, Stack, User } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { DashboardShell } from "@kumi/ui/dashboard-shell"

const NAV = [
  {
    id: "overview",
    label: "Overview",
    icon: <Stack size={16} weight="light" aria-hidden />,
    body: "Fleet health, spend, and the runs that need you — summarized in one column.",
  },
  {
    id: "queue",
    label: "Queue",
    icon: <ListBullets size={16} weight="light" aria-hidden />,
    body: "Queued runs with their owners, budgets, and expected start windows.",
  },
  {
    id: "alerts",
    label: "Alerts",
    icon: <Bell size={16} weight="light" aria-hidden />,
    body: "Alerts grouped by severity, newest first, with one-click acknowledgement.",
  },
  {
    id: "account",
    label: "Account",
    icon: <User size={16} weight="light" aria-hidden />,
    body: "Workspace members, roles, and the keys your agents run with.",
  },
]

export default function DashboardShellDemo() {
  const [active, setActive] = useState("overview")
  const current = NAV.find((item) => item.id === active) ?? NAV[0]

  return (
    <DashboardShell
      navItems={NAV}
      activeId={active}
      onActiveChange={setActive}
      brandName="Kumi workspace"
      headerMeta={`Section / ${active}`}
      user={
        <span className="flex min-w-0 items-center gap-2 px-1">
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <span className="min-w-0">
            <span className="block truncate text-sm font-normal text-foreground">Miko Kato</span>
            <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
              Admin
            </span>
          </span>
        </span>
      }
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm font-normal text-foreground">{current.label} panel</p>
        <p className="max-w-md text-sm font-normal text-muted-foreground">{current.body}</p>
      </div>
    </DashboardShell>
  )
}
