import * as React from "react"

import { HumanInTheLoop } from "@kumi/ui/human-in-the-loop"
import type { HumanTaskItem } from "@kumi/ui/human-in-the-loop"

const INITIAL: HumanTaskItem[] = [
  { id: "t1", title: "Publish release notes?", detail: "Atlas wants to post v2.4 notes to the changelog.", agent: "Atlas", priority: "normal", requestedAt: "09:28" },
  { id: "t2", title: "Confirm production restart", detail: "Restarting RELAY-0420 drops 3 in-flight sessions.", agent: "Bea", priority: "urgent", requestedAt: "09:31" },
]

export default function HumanInTheLoopDemo() {
  const [tasks, setTasks] = React.useState(INITIAL)
  const [log, setLog] = React.useState("2 tasks are waiting on you.")

  function remove(id: string, verb: string) {
    const task = tasks.find((t) => t.id === id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setLog(`${verb}: ${task?.title ?? id}.`)
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <HumanInTheLoop
        tasks={tasks}
        subtitle="Agent questions that only a person can answer"
        onApproveTask={(id) => remove(id, "Approved")}
        onDenyTask={(id) => remove(id, "Denied")}
        onEscalateTask={(id) => setLog(`Escalated: ${tasks.find((t) => t.id === id)?.title ?? id}.`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
