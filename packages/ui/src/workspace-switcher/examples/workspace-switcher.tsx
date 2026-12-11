import * as React from "react"

import { WorkspaceSwitcher, type WorkspaceSwitcherWorkspace } from "@kumi/ui/workspace-switcher"

const INITIAL: WorkspaceSwitcherWorkspace[] = [
  { id: "acme", name: "Acme Labs", plan: "Team" },
  { id: "personal", name: "Personal", plan: "Free" },
]

const STAGES = ["acme", "personal"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

export default function WorkspaceSwitcherDemo() {
  const [workspaces, setWorkspaces] = React.useState(INITIAL)
  const [current, setCurrent] = React.useState("acme")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setCurrent(STAGES[stageRef.current]!)
  })

  const createWorkspace = () => {
    const id = `workspace-${workspaces.length + 1}`
    setWorkspaces((list) => [...list, { id, name: `Workspace ${list.length + 1}`, plan: "Free" }])
    setCurrent(id)
  }

  return (
    <div {...loop} className="flex flex-col gap-3">
      <WorkspaceSwitcher workspaces={workspaces} value={current} onValueChange={(id) => setCurrent(id)} onCreate={createWorkspace} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        WORKSPACE / {workspaces.find((workspace) => workspace.id === current)?.name.toUpperCase() ?? "NONE"} · {workspaces.length} TOTAL
      </p>
    </div>
  )
}
