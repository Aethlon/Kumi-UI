import * as React from "react"

import { ActionItemCard, type ActionItemCardProps } from "@kumi/ui/action-item-card"

type Task = Pick<
  ActionItemCardProps,
  "title" | "description" | "owner" | "due" | "priority"
> & { id: string }

const TASKS: Task[] = [
  {
    id: "recap",
    title: "Send the Q3 recap to finance",
    description: "Include the churn table and the revised forecast.",
    owner: "Mina Rao",
    due: "Thu · 17:00",
    priority: "high",
  },
  {
    id: "room",
    title: "Book the review room",
    owner: "Alex Chen",
    due: "Fri · 09:00",
    priority: "normal",
  },
  {
    id: "vendor",
    title: "Confirm vendor signatures",
    description: "Two countersignatures still outstanding.",
    owner: "Priya Nair",
    due: "Mon · 12:00",
    priority: "urgent",
  },
]

/* Living preview: checks tasks off one at a time on a 2.6s loop, then resets.
   Pauses on hover/focus, hands over permanently on the first interaction, and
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

const STAGES: string[][] = [
  [],
  ["recap"],
  ["recap", "room"],
  ["recap", "room", "vendor"],
]

export default function ActionItemCardExample() {
  const [done, setDone] = React.useState<string[]>(STAGES[0])
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % STAGES.length
    setStage(next)
    setDone(STAGES[next])
  })

  function toggle(id: string, checked: boolean) {
    loop.handOver()
    setDone((prev) =>
      checked ? [...prev.filter((v) => v !== id), id] : prev.filter((v) => v !== id),
    )
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      {TASKS.map((task) => (
        <ActionItemCard
          key={task.id}
          title={task.title}
          description={task.description}
          owner={task.owner}
          due={task.due}
          priority={task.priority}
          checked={done.includes(task.id)}
          onCheckedChange={(checked) => toggle(task.id, checked)}
        />
      ))}
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {done.length} of {TASKS.length} done
      </p>
    </div>
  )
}
