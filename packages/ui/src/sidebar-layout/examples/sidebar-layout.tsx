import * as React from "react"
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

/* Living example helpers: a calm deterministic loop that pauses on hover or
   focus, hands over permanently on interaction, and never runs when the user
   prefers reduced motion. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return reduced
}

function useLivingLoop(steps: number, intervalMs = 2600) {
  const reduced = usePrefersReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (reduced || held || paused) return
    const id = window.setInterval(
      () => setStep((value) => (value + 1) % steps),
      intervalMs,
    )
    return () => window.clearInterval(id)
  }, [reduced, held, paused, steps, intervalMs])

  return {
    step: reduced ? 0 : step,
    reduced,
    held,
    handOver: () => setHeld(true),
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    status: held ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "playing",
  }
}

export default function SidebarLayoutDemo() {
  const loop = useLivingLoop(NAV.length)
  const [manualActive, setManualActive] = React.useState<NavId | null>(null)
  const active = manualActive ?? NAV[loop.step].id

  function select(id: NavId) {
    loop.handOver()
    setManualActive(id)
  }

  return (
    <div
      data-autoplay={loop.status}
      className="w-full"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
    >
      <SidebarLayout
        collapsible
        sidebarMeta="Workspace"
        sidebarLabel="Workspace navigation"
        onCollapsedChange={() => loop.handOver()}
        header={
          <>
            <span className="flex min-w-0 items-center gap-2">
              <Avatar>
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <span className="truncate text-sm font-normal text-foreground">Miko Kato</span>
            </span>
            <span
              className="font-dotmatrix text-xs text-muted-foreground uppercase"
            >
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
                  onClick={() => select(item.id)}
                  className={
                    "flex min-h-9 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none select-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none max-sm:min-h-11 " +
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
          <p key={active} className="s02-overlay-in text-sm font-normal text-foreground">
            {NAV.find((item) => item.id === active)?.label} panel
          </p>
          <p className="text-sm font-normal text-muted-foreground">
            The rail stacks above the main column at 390px and collapses to an
            icon rail on wider screens.
          </p>
        </div>
      </SidebarLayout>
    </div>
  )
}
