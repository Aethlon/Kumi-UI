import * as React from "react"
import { Bell, ListBullets, Stack, User } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { DashboardShell } from "@kumi/ui/dashboard-shell"

const NAV = [
  {
    id: "overview",
    label: "Overview",
    icon: <Stack size={16} weight="light" aria-hidden />,
    body: "Fleet health, spend, and the runs that need you - summarized in one column.",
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

/* Living preview: the active section walks the rail on a calm deterministic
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

export default function DashboardShellDemo() {
  const [active, setActive] = React.useState("overview")
  const loop = useLivingLoop(() => {
    const index = NAV.findIndex((item) => item.id === active)
    setActive(NAV[(index + 1) % NAV.length].id)
  })
  const current = NAV.find((item) => item.id === active) ?? NAV[0]

  return (
    <DashboardShell
      {...loop}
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
      <div key={active} className="s02-pop-in flex flex-col gap-2 [animation-duration:var(--duration-tooltip-in)] motion-reduce:animate-none">
        <p className="text-sm font-normal text-foreground">{current.label} panel</p>
        <p className="max-w-md text-sm font-normal text-muted-foreground">{current.body}</p>
      </div>
    </DashboardShell>
  )
}
