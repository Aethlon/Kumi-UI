import { useState } from "react"
import { Bell, ListBullets, Stack, User } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { SidebarLayout } from "@kumi/ui/sidebar-layout"

const NAV = [
  { id: "overview", label: "Overview", icon: Stack },
  { id: "queue", label: "Queue", icon: ListBullets },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "account", label: "Account", icon: User },
] as const

type NavId = (typeof NAV)[number]["id"]

export default function SidebarLayoutDemo() {
  const [active, setActive] = useState<NavId>("overview")

  return (
    <SidebarLayout
      collapsible
      sidebarMeta="Workspace"
      sidebarLabel="Workspace navigation"
      header={
        <>
          <span className="flex min-w-0 items-center gap-2">
            <Avatar>
              <AvatarFallback>MK</AvatarFallback>
            </Avatar>
            <span className="truncate text-sm font-normal text-foreground">Miko Kato</span>
          </span>
          <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
            Section / {active}
          </span>
        </>
      }
      sidebar={
        <nav aria-label="Workspace" className="flex flex-col gap-1">
          {NAV.map((item) => {
            const Icon = item.icon
            const selected = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-current={selected ? "page" : undefined}
                onClick={() => setActive(item.id)}
                className={
                  "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 " +
                  (selected
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                <Icon size={16} weight="light" aria-hidden className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            )
          })}
        </nav>
      }
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm font-normal text-foreground">
          {NAV.find((item) => item.id === active)?.label} panel
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          The rail stacks above the main column at 390px and collapses to an
          icon rail on wider screens.
        </p>
      </div>
    </SidebarLayout>
  )
}
