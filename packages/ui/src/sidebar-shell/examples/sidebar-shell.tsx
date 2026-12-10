import * as React from "react"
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

const ITEM_IDS = SECTIONS.flatMap((section) => section.items.map((item) => item.id))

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

export default function SidebarShellDemo() {
  const loop = useLivingLoop(ITEM_IDS.length)
  const [manualActive, setManualActive] = React.useState<string | null>(null)
  const active = manualActive ?? ITEM_IDS[loop.step]
  const current = SECTIONS.flatMap((section) => section.items).find(
    (item) => item.id === active,
  )

  function select(id: string) {
    loop.handOver()
    setManualActive(id)
  }

  return (
    <div
      data-autoplay={loop.status}
      className="w-full max-w-2xl"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
    >
      <SidebarShell
        sections={SECTIONS}
        activeId={active}
        onActiveChange={select}
        onCollapsedChange={() => loop.handOver()}
        railVariant="inset"
        brandName="Kumi workspace"
        footer={
          <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Plan / Team
          </p>
        }
      >
        <p key={active} className="s02-overlay-in text-sm font-normal text-foreground">
          {current?.label} panel
        </p>
        <p className="mt-1 text-sm font-normal text-muted-foreground">
          Rail variants change the chrome only - inset here. Collapse the rail to
          keep icons while the main column takes the room.
        </p>
      </SidebarShell>
    </div>
  )
}
