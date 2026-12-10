import * as React from "react"

import { DashboardLayout } from "@kumi/ui/dashboard-layout"
import { Button } from "@kumi/ui/button"
import { PanelLeftCloseIcon, PanelLeftOpenIcon, SearchIcon } from "@kumi/icons"

const navItems = ["Overview", "Runs", "Agents", "Tokens", "Settings"]
const metrics = [
  { label: "Running", value: "12", signal: "bg-rx-sky" },
  { label: "Done today", value: "384", signal: "bg-rx-emerald" },
  { label: "Needs you", value: "3", signal: "bg-rx-amber" },
  { label: "Failed", value: "1", signal: "bg-rx-rose" },
]

/* Living preview: the active view walks the rail on a calm deterministic
   loop. It pauses on hover/focus, hands over on the first interaction and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const id = window.setInterval(() => stepRef.current(), delay)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reduced, delay])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduced
        ? "static"
        : paused
          ? "paused"
          : "running",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
      onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function DashboardLayoutExample() {
  const [open, setOpen] = React.useState(true)
  const [active, setActive] = React.useState("Overview")
  const loop = useLivingLoop(() =>
    setActive((current) => navItems[(navItems.indexOf(current) + 1) % navItems.length]),
  )

  return (
    <DashboardLayout
      {...loop}
      sidebarOpen={open}
      onSidebarOpenChange={setOpen}
      sidebarLabel="Dashboard navigation"
      headerSticky
      sidebar={
        <nav aria-label="Dashboard" className="flex h-full flex-col gap-1 p-3">
          <p className="px-2 pb-2 text-sm font-normal text-foreground">Kumi Workspace</p>
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              aria-current={active === item ? "page" : undefined}
              onClick={() => setActive(item)}
              className={
                active === item
                  ? "flex min-h-11 items-center gap-2 rounded-lg bg-accent px-2.5 py-1.5 text-left text-sm font-normal text-accent-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-0"
                  : "flex min-h-11 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-0"
              }
            >
              <span
                aria-hidden
                className={
                  active === item
                    ? "size-1.5 rounded-full bg-brand transition-colors duration-200"
                    : "size-1.5 rounded-full bg-border transition-colors duration-200"
                }
              />
              {item}
            </button>
          ))}
          <p className="mt-auto px-2 font-dotmatrix text-xs text-muted-foreground">REGION EU-WEST-1</p>
        </nav>
      }
      header={
        <div className="flex items-center gap-2 border-b border-border/35 bg-background px-3 py-2 sm:px-4">
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Toggle sidebar" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? <PanelLeftCloseIcon aria-hidden /> : <PanelLeftOpenIcon aria-hidden />}
          </Button>
          <p className="text-sm font-normal text-foreground">{active}</p>
          <Button variant="outline" size="sm" className="ml-auto max-sm:min-h-11">
            <SearchIcon aria-hidden />
            Search
          </Button>
        </div>
      }
      footer={
        <p className="border-t border-border/35 px-4 py-2 font-dotmatrix text-xs text-muted-foreground">
          SHELL FOOTER - SIDEBAR {open ? "OPEN" : "CLOSED"} - VIEW {active.toUpperCase()}
        </p>
      }
    >
      <div className="grid gap-3 p-4">
        <p className="text-sm font-normal text-muted-foreground">
          {active} view inside the dashboard shell. Toggle the sidebar - on narrow screens it overlays.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-border/35 bg-card p-4">
              <p className="flex items-center gap-2 text-sm font-normal text-muted-foreground">
                <span aria-hidden className={`size-1.5 rounded-full ${metric.signal}`} />
                {metric.label}
              </p>
              <p className="mt-1 font-dotmatrix text-2xl text-foreground">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
