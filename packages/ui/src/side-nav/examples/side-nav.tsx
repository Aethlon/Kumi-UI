import * as React from "react"
import { Bell, Gear, House } from "@phosphor-icons/react"

import {
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
} from "@kumi/icons"
import { SideNav, SideNavItem, SideNavSection } from "@kumi/ui/side-nav"

const ITEMS = [
  {
    id: "home",
    label: "Home",
    icon: <House size={16} weight="light" aria-hidden />,
  },
  {
    id: "alerts",
    label: "Alerts",
    icon: <Bell size={16} weight="light" aria-hidden />,
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Gear size={16} weight="light" aria-hidden />,
  },
] as const

export function SideNavExample() {
  const [active, setActive] = React.useState<string>("home")
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="flex h-80 w-full min-w-0 overflow-hidden">
      <SideNav
        aria-label="Workspace"
        collapsed={collapsed}
        header={
          <>
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full bg-rx-emerald"
            />
            {!collapsed ? (
              <span className="truncate text-sm font-normal">Acme Workspace</span>
            ) : null}
          </>
        }
        footer={
          <button
            type="button"
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((value) => !value)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-2 py-1.5 text-xs font-normal whitespace-nowrap text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {collapsed ? (
              <PanelLeftOpenIcon aria-hidden />
            ) : (
              <>
                <PanelLeftCloseIcon aria-hidden />
                <span>Collapse</span>
              </>
            )}
          </button>
        }
      >
        <SideNavSection label="General">
          {ITEMS.map((item) => (
            <SideNavItem
              key={item.id}
              href={`#${item.id}`}
              icon={item.icon}
              aria-label={item.label}
              active={item.id === active}
              onClick={(event) => {
                event.preventDefault()
                setActive(item.id)
              }}
            >
              {item.label}
            </SideNavItem>
          ))}
        </SideNavSection>
      </SideNav>
      <div className="flex min-w-0 flex-1 items-start p-4">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          ACTIVE / {(ITEMS.find((item) => item.id === active)?.label ?? "Home").toUpperCase()}
          {" · "}
          {collapsed ? "RAIL / ICON" : "RAIL / FULL"}
        </p>
      </div>
    </div>
  )
}

export default SideNavExample
