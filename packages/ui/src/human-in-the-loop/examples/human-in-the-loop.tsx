import * as React from "react"

import { HumanInTheLoop } from "@kumi/ui/human-in-the-loop"
import type { HumanTaskItem } from "@kumi/ui/human-in-the-loop"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const INITIAL: HumanTaskItem[] = [
  { id: "t1", title: "Publish release notes?", detail: "Atlas wants to post v2.4 notes to the changelog.", agent: "Atlas", priority: "normal", requestedAt: "09:28" },
  { id: "t2", title: "Confirm production restart", detail: "Restarting RELAY-0420 drops 3 in-flight sessions.", agent: "Bea", priority: "urgent", requestedAt: "09:31" },
]

export default function HumanInTheLoopDemo() {
  const [tick, setTick] = React.useState(0)
  const [manualTasks, setManualTasks] = React.useState<HumanTaskItem[] | null>(null)
  const [log, setLog] = React.useState("2 tasks are waiting on you.")
  const loop = useLivingLoop(() => setTick((value) => value + 1))

  const phase = tick % 3
  const loopedTasks = phase === 0 ? INITIAL : phase === 1 ? INITIAL.slice(1) : []
  const tasks = manualTasks ?? loopedTasks

  function remove(id: string, verb: string) {
    const task = tasks.find((item) => item.id === id)
    loop.engage()
    setManualTasks(tasks.filter((item) => item.id !== id))
    setLog(`${verb}: ${task?.title ?? id}.`)
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...loop.pauseProps}>
      <HumanInTheLoop
        tasks={tasks}
        subtitle="Agent questions that only a person can answer"
        onApproveTask={(id) => remove(id, "Approved")}
        onDenyTask={(id) => remove(id, "Denied")}
        onEscalateTask={(id) => {
          loop.engage()
          setLog(`Escalated: ${tasks.find((task) => task.id === id)?.title ?? id}.`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
