import * as React from "react"
import { CompassIcon as Compass, HouseIcon as House } from "@kumi/icons"

import { NavLink } from "@kumi/ui/nav-link"

const routes = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components" },
  { id: "agents", label: "Agents", href: "/agents" },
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

export default function NavLinkDemo() {
  const [current, setCurrent] = React.useState("docs")
  const loop = useLivingLoop(() => {
    setCurrent((value) => {
      const index = routes.findIndex((route) => route.id === value)
      return routes[(index + 1) % routes.length].id
    })
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <nav aria-label="Demo" className="flex flex-wrap items-center gap-1">
        {routes.map((route) => (
          <NavLink
            key={route.id}
            href={route.href}
            active={route.id === current}
            icon={route.id === "home" ? <House weight="light" /> : undefined}
            onClick={(event) => {
              event.preventDefault()
              setCurrent(route.id)
            }}
          >
            {route.label}
          </NavLink>
        ))}
      </nav>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ROUTE / {current.toUpperCase()} · ARIA-CURRENT ON ACTIVE LINK
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <NavLink href="/guides" variant="underline" icon={<Compass weight="light" />}>
          Guides
        </NavLink>
        <NavLink href="https://example.com" external variant="underline">
          Example
        </NavLink>
        <NavLink href="/soon" disabled variant="underline">
          Soon
        </NavLink>
      </div>
    </div>
  )
}
