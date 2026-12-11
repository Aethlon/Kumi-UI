import * as React from "react"
import { FolderIcon as Folder } from "@kumi/icons"

import { NavGroup } from "@kumi/ui/nav-group"
import { NavItem } from "@kumi/ui/nav-item"

const library = [
  { id: "files", label: "Files", href: "/files" },
  { id: "shared", label: "Shared", href: "/shared", badge: 2 },
  { id: "archived", label: "Archived", href: "/archived" },
]

const STEPS = [
  { current: "files", trashOpen: false },
  { current: "shared", trashOpen: true },
  { current: "archived", trashOpen: false },
  { current: "files", trashOpen: true },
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

export default function NavGroupDemo() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const [trashOpen, setTrashOpen] = React.useState(false)
  const step = STEPS[stepIndex]
  const loop = useLivingLoop(() => {
    setStepIndex((current) => {
      const next = (current + 1) % STEPS.length
      setTrashOpen(STEPS[next].trashOpen)
      return next
    })
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xs gap-1">
      <NavGroup label="Library" icon={<Folder weight="light" />} badge={library.length} defaultOpen>
        <ul className="grid gap-1" aria-label="Library">
          {library.map((item) => (
            <li key={item.id}>
              <NavItem
                href={item.href}
                badge={item.badge}
                active={item.id === step.current}
                onClick={(event) => {
                  event.preventDefault()
                  setStepIndex(library.findIndex((entry) => entry.id === item.id))
                }}
              >
                {item.label}
              </NavItem>
            </li>
          ))}
        </ul>
      </NavGroup>
      <NavGroup label="Trash" badge={0} open={trashOpen} onOpenChange={setTrashOpen}>
        <p className="px-2.5 py-1 text-xs font-normal text-muted-foreground">Nothing here.</p>
      </NavGroup>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {step.current.toUpperCase()} · GROUPS COLLAPSE INDEPENDENTLY
      </p>
    </div>
  )
}
