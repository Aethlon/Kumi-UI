import * as React from "react"
import {
  BellIcon as Bell,
  FolderIcon as Folder,
  SettingsIcon as Gear,
  HouseIcon as House,
} from "@kumi/icons"

import { NavItem } from "@kumi/ui/nav-item"

const items = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  {
    id: "inbox",
    label: "Inbox",
    href: "/inbox",
    icon: <Bell weight="light" />,
    badge: 3,
    description: "3 unread conversations",
  },
  {
    id: "files",
    label: "Files",
    href: "/files",
    icon: <Folder weight="light" />,
    description: "Shared drive",
  },
  { id: "settings", label: "Settings", href: "/settings", icon: <Gear weight="light" /> },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export default function NavItemDemo() {
  const [current, setCurrent] = React.useState("inbox")
  const loop = useLivingLoop(() => {
    setCurrent((value) => {
      const index = items.findIndex((item) => item.id === value)
      return items[(index + 1) % items.length].id
    })
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xs gap-3">
      <ul className="grid gap-1" aria-label="Demo">
        {items.map((item) => (
          <li key={item.id}>
            <NavItem
              href={item.href}
              icon={item.icon}
              badge={item.badge}
              description={item.description}
              active={item.id === current}
              onClick={(event) => {
                event.preventDefault()
                setCurrent(item.id)
              }}
            >
              {item.label}
            </NavItem>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}
