import * as React from "react"

import {
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  BellIcon as Bell,
  SettingsIcon as Gear,
  HouseIcon as House,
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

/* Living preview: a calm autoplay of the primary state change (the active
   item). It pauses on hover/focus, hands over permanently on the first user
   interaction, and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function SideNavExample() {
  const [active, setActive] = React.useState<string>("home")
  const [collapsed, setCollapsed] = React.useState(false)
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % ITEMS.length
    setActive(ITEMS[activeRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="flex h-80 w-full min-w-0 overflow-hidden">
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
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-2 py-1.5 text-xs font-normal whitespace-nowrap text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted/60 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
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
                activeRef.current = ITEMS.findIndex((entry) => entry.id === item.id)
              }}
            >
              {item.label}
            </SideNavItem>
          ))}
        </SideNavSection>
      </SideNav>
      <div className="flex min-w-0 flex-1 items-start p-4">
        <p
          key={active + String(collapsed)}
          className="s02-reveal font-dotmatrix text-xs text-muted-foreground"
          style={{ animationDuration: "200ms" }}
        >
          ACTIVE / {(ITEMS.find((item) => item.id === active)?.label ?? "Home").toUpperCase()}
          {" · "}
          {collapsed ? "RAIL / ICON" : "RAIL / FULL"}
        </p>
      </div>
    </div>
  )
}

export default SideNavExample
