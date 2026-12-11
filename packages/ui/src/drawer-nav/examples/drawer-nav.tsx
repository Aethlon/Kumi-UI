import * as React from "react"
import {
  BellIcon as Bell,
  FolderIcon as Folder,
  SettingsIcon as Gear,
  HouseIcon as House,
} from "@kumi/icons"

import { Avatar, AvatarFallback } from "../../avatar/avatar"
import { DrawerNav, type DrawerNavGroup } from "@kumi/ui/drawer-nav"

const groups: DrawerNavGroup[] = [
  {
    id: "workspace",
    label: "Workspace",
    links: [
      { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
      {
        id: "inbox",
        label: "Inbox",
        href: "/inbox",
        icon: <Bell weight="light" />,
        badge: 3,
        description: "3 unread conversations",
      },
      { id: "settings", label: "Settings", href: "/settings", icon: <Gear weight="light" /> },
    ],
  },
  {
    id: "library",
    label: "Library",
    icon: <Folder weight="light" />,
    badge: 3,
    links: [
      { id: "files", label: "Files", href: "/files" },
      { id: "shared", label: "Shared", href: "/shared", badge: 2 },
      { id: "archived", label: "Archived", href: "/archived" },
    ],
  },
]

const WORKSPACE_IDS = ["home", "inbox", "settings"] as const

/* Living preview: a calm autoplay that cycles the active workspace link. It
   pauses on hover/focus, hands over permanently on the first user interaction,
   and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function DrawerNavExample() {
  const [current, setCurrent] = React.useState<string>("inbox")
  const loop = useLivingLoop(() => {
    setCurrent((id) => {
      const index = WORKSPACE_IDS.indexOf(id as (typeof WORKSPACE_IDS)[number])
      return WORKSPACE_IDS[(index + 1) % WORKSPACE_IDS.length]!
    })
  })

  return (
    <div {...loop} className="grid w-full max-w-xs gap-3">
      <DrawerNav
        title="Acme"
        description="Workspace navigation"
        actions={
          <span className="font-dotmatrix text-xs font-normal text-muted-foreground">WS-01</span>
        }
        groups={groups}
        activeId={current}
        onNavigate={(link, event) => {
          event.preventDefault()
          setCurrent(link.id)
        }}
        footer={
          <div className="flex items-center gap-2.5">
            <Avatar size="sm">
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <span className="min-w-0">
              <span className="block truncate text-sm font-normal text-foreground">
                Maya Chen
              </span>
              <span className="block truncate font-dotmatrix text-xs font-normal text-muted-foreground">
                maya@acme.example
              </span>
            </span>
          </div>
        }
      />
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground">
        ACTIVE / {current.toUpperCase()} · GROUPS COLLAPSE AT 390PX DRAWER WIDTH
      </p>
    </div>
  )
}

export default DrawerNavExample
