import * as React from "react"

import { CommandMenu, type CommandMenuAction } from "@kumi/ui/command-menu"

const ACTIONS: CommandMenuAction[] = [
  { id: "gh", label: "Search GitHub pull requests", group: "Tools", shortcut: "⌘1" },
  { id: "lin", label: "Attach Linear issue context", group: "Tools", shortcut: "⌘2" },
  { id: "sql", label: "Inspect staging trace table", group: "Tools", shortcut: "⌘3" },
  { id: "run", label: "Replay last agent run", group: "Commands", shortcut: "R" },
  { id: "theme", label: "Switch surface contrast", group: "Commands", shortcut: "T" },
]

/* Living preview: a calm autoplay of the primary state change (the highlighted
   command). It pauses on hover/focus, hands over permanently on the first user
   interaction, and stays static under prefers-reduced-motion. */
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

export default function CommandMenuDemo() {
  const [selectedId, setSelectedId] = React.useState<string | null>(ACTIONS[0]!.id)
  const [last, setLast] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = ACTIONS.findIndex((action) => action.id === current)
      return ACTIONS[(index + 1) % ACTIONS.length]!.id
    })
  })

  return (
    <div {...loop} className="grid w-full gap-3">
      <CommandMenu
        actions={ACTIONS}
        selectedId={selectedId}
        onSelectedChange={setSelectedId}
        onSelect={(id) => setLast(id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        HIGHLIGHT / {(selectedId ?? "").toUpperCase()}
        {last ? ` · OPENED / ${last.toUpperCase()}` : ""}
      </p>
    </div>
  )
}
