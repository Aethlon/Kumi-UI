import * as React from "react"

import { TerminalTabs, type TerminalTabItem } from "@kumi/ui/terminal-tabs"

const INITIAL: TerminalTabItem[] = [
  { id: "dev", label: "dev", meta: "zsh", status: "running" },
  { id: "build", label: "build", meta: ":3001", status: "idle" },
  { id: "db", label: "db", status: "error" },
]

export default function TerminalTabsExample() {
  const [tabs, setTabs] = React.useState(INITIAL)
  const [activeId, setActiveId] = React.useState("dev")
  const [counter, setCounter] = React.useState(2)

  function close(id: string) {
    setTabs((prev) => {
      const next = prev.filter((tab) => tab.id !== id)
      if (id === activeId && next[0]) setActiveId(next[0].id)
      return next
    })
  }

  function add() {
    const id = "shell-" + counter
    setCounter((value) => value + 1)
    setTabs((prev) => [...prev, { id, label: "shell-" + counter, meta: "zsh" }])
    setActiveId(id)
  }

  const active = tabs.find((tab) => tab.id === activeId)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <TerminalTabs tabs={tabs} activeId={activeId} onTabChange={setActiveId} onClose={close} onAdd={add} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Active session: {active ? active.label : "none"}
      </p>
    </div>
  )
}
