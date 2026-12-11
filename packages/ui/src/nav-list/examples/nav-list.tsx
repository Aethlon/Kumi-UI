import * as React from "react"

import { NavList } from "@kumi/ui/nav-list"
import { NavItem } from "@kumi/ui/nav-item"

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components" },
  { id: "agents", label: "Agents", href: "/agents" },
]

const STEPS = [
  { orientation: "vertical", current: "docs" },
  { orientation: "horizontal", current: "components" },
  { orientation: "vertical", current: "agents" },
  { orientation: "horizontal", current: "home" },
] as const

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

export default function NavListDemo() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const step = STEPS[stepIndex]
  const loop = useLivingLoop(() => {
    setStepIndex((value) => (value + 1) % STEPS.length)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <NavList label="Demo" orientation={step.orientation} className="min-w-0">
        {items.map((item) => (
          <li key={item.id} className={step.orientation === "horizontal" ? "w-auto" : undefined}>
            <NavItem
              href={item.href}
              active={item.id === step.current}
              className={step.orientation === "horizontal" ? "w-auto" : undefined}
              onClick={(event) => {
                event.preventDefault()
                const index = items.findIndex((entry) => entry.id === item.id)
                setStepIndex(index % STEPS.length)
              }}
            >
              {item.label}
            </NavItem>
          </li>
        ))}
      </NavList>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ORIENTATION / {step.orientation.toUpperCase()} · ACTIVE / {step.current.toUpperCase()}
      </p>
    </div>
  )
}
