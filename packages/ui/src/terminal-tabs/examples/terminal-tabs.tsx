import * as React from "react"

import { TerminalTabs, type TerminalTabItem } from "@kumi/ui/terminal-tabs"

const INITIAL: TerminalTabItem[] = [
  { id: "dev", label: "dev", meta: "zsh", status: "running" },
  { id: "build", label: "build", meta: ":3001", status: "idle" },
  { id: "db", label: "db", status: "error" },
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
    handOver,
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

export default function TerminalTabsExample() {
  const [tabs, setTabs] = React.useState(INITIAL)
  const [activeId, setActiveId] = React.useState("dev")
  const [counter, setCounter] = React.useState(2)
  const loop = useLivingLoop(() => {
    setActiveId((current) => {
      const index = tabs.findIndex((tab) => tab.id === current)
      const next = tabs[(index + 1) % tabs.length]
      return next ? next.id : current
    })
  })

  function close(id: string) {
    loop.handOver()
    setTabs((prev) => {
      const next = prev.filter((tab) => tab.id !== id)
      if (id === activeId && next[0]) setActiveId(next[0].id)
      return next
    })
  }

  function add() {
    loop.handOver()
    const id = "shell-" + counter
    setCounter((value) => value + 1)
    setTabs((prev) => [...prev, { id, label: "shell-" + counter, meta: "zsh" }])
    setActiveId(id)
  }

  const active = tabs.find((tab) => tab.id === activeId)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <TerminalTabs
        tabs={tabs}
        activeId={activeId}
        onTabChange={(id) => {
          loop.handOver()
          setActiveId(id)
        }}
        onClose={close}
        onAdd={add}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Active session: {active ? active.label : "none"}
      </p>
    </div>
  )
}
