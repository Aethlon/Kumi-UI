import * as React from "react"
import { BellIcon as Bell, FolderIcon as Folder, HouseIcon as House } from "@kumi/icons"

import { Badge } from "../../badge/badge"
import { NavItem } from "../../nav-item/nav-item"
import { NavSection } from "@kumi/ui/nav-section"

const library = [
  { id: "files", label: "Files", href: "/files", icon: <Folder weight="light" /> },
  { id: "shared", label: "Shared", href: "/shared", badge: 2 },
  { id: "archived", label: "Archived", href: "/archived" },
]

const workspace = [
  { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
  { id: "inbox", label: "Inbox", href: "/inbox", icon: <Bell weight="light" />, badge: 3 },
]

const ALL_IDS = [...library.map((item) => item.id), ...workspace.map((item) => item.id)]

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

export function NavSectionExample() {
  const [current, setCurrent] = React.useState("shared")
  const loop = useLivingLoop(() => {
    setCurrent((value) => {
      const index = ALL_IDS.indexOf(value)
      return ALL_IDS[(index + 1) % ALL_IDS.length]
    })
  })

  function renderItem(item: (typeof library)[number] | (typeof workspace)[number]) {
    return (
      <NavItem
        key={item.id}
        href={item.href}
        icon={"icon" in item ? item.icon : undefined}
        badge={"badge" in item ? item.badge : undefined}
        active={item.id === current}
        onClick={(event) => {
          event.preventDefault()
          setCurrent(item.id)
        }}
      >
        {item.label}
      </NavItem>
    )
  }

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xs gap-5">
      <NavSection
        label="Library"
        description="Shared drive files"
        action={<Badge variant="secondary">{library.length}</Badge>}
      >
        {library.map(renderItem)}
      </NavSection>
      <NavSection variant="bordered" label="Workspace">
        {workspace.map(renderItem)}
      </NavSection>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs font-normal text-muted-foreground"
      >
        ACTIVE / {current.toUpperCase()}
      </p>
    </div>
  )
}

export default NavSectionExample
