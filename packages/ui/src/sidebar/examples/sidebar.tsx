import * as React from "react"
import { ActivityIcon as Pulse, LayersIcon as Stack } from "@kumi/icons"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@kumi/ui/sidebar"

const ITEMS = [
  { id: "telemetry", label: "Telemetry", icon: Pulse },
  { id: "components", label: "Components", icon: Stack },
] as const

/* Living preview: a calm autoplay alternating the active menu item while the
   rail stays expanded. It pauses on hover/focus, hands over permanently on
   the first user interaction (including the trigger), and stays static under
   prefers-reduced-motion. */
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

export default function SidebarDemo() {
  const [active, setActive] = React.useState<string>("telemetry")
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % ITEMS.length
    setActive(ITEMS[activeRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="w-full">
      <SidebarProvider className="h-72 min-h-0 overflow-hidden rounded-2xl bg-muted/20">
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <p className="px-2 font-dotmatrix text-xs text-muted-foreground">
              AETHLON / 02
            </p>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Relays</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {ITEMS.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        isActive={item.id === active}
                        onClick={() => {
                          setActive(item.id)
                          activeRef.current = ITEMS.findIndex((entry) => entry.id === item.id)
                        }}
                      >
                        <item.icon weight="light" />
                        {item.label}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="bg-background p-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <p className="font-normal text-sm text-muted-foreground">
              Inset content
            </p>
          </div>
          <p
            key={active}
            className="s02-reveal mt-2 font-dotmatrix text-xs text-muted-foreground"
            style={{ animationDuration: "200ms" }}
          >
            ACTIVE / {active.toUpperCase()}
          </p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
