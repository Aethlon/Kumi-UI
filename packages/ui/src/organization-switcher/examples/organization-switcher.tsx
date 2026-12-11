import * as React from "react"

import { OrganizationSwitcher, type OrganizationOption } from "@kumi/ui/organization-switcher"

const ORGANIZATIONS: OrganizationOption[] = [
  { id: "aethlon", name: "Aethlon Labs", code: "AT-01", plan: "PRO" },
  { id: "kumi", name: "Kumi Studio", code: "KM-02", plan: "TEAM" },
  { id: "northwind", name: "Northwind", code: "NW-03", plan: "STARTER" },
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

export default function OrganizationSwitcherExample() {
  const [value, setValue] = React.useState("aethlon")
  const org = ORGANIZATIONS.find((entry) => entry.id === value) ?? ORGANIZATIONS[0]
  const loop = useLivingLoop(() => {
    setValue((current) => {
      const index = ORGANIZATIONS.findIndex((entry) => entry.id === current)
      return ORGANIZATIONS[(index + 1) % ORGANIZATIONS.length].id
    })
  })

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <OrganizationSwitcher
          organizations={ORGANIZATIONS}
          value={value}
          onValueChange={(id) => setValue(id)}
        />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          ORG · {org.code} · {org.plan}
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
        Workspace for <span className="text-foreground">{org.name}</span> — switch from the menu
        above.
      </p>
      <OrganizationSwitcher variant="quiet" size="sm" label="Small organization switcher" />
    </div>
  )
}
