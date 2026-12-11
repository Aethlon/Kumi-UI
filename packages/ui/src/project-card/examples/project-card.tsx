import * as React from "react"

import {
  ProjectCard,
  type ProjectCardStatus,
} from "@kumi/ui/project-card"

const SUBTASK_LABELS = [
  "Discovery interviews",
  "Design tokens",
  "Onboarding flow",
  "Settings shell",
  "Beta invites",
  "Launch checklist",
] as const

/* Deterministic stage cycle: subtasks complete one by one while the status
   word follows the work, then the cycle restarts. */
const STAGES: { status: ProjectCardStatus; doneCount: number }[] = [
  { status: "on-track", doneCount: 4 },
  { status: "on-track", doneCount: 5 },
  { status: "at-risk", doneCount: 5 },
  { status: "at-risk", doneCount: 6 },
  { status: "paused", doneCount: 6 },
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

export default function ProjectCardDemo() {
  const [stage, setStage] = React.useState(0)
  const [status, setStatus] = React.useState<ProjectCardStatus>("on-track")
  const loop = useLivingLoop(() => {
    setStage((value) => {
      const next = (value + 1) % STAGES.length
      setStatus(STAGES[next].status)
      return next
    })
  })
  const current = STAGES[stage % STAGES.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <ProjectCard
        title="Apollo launch"
        subtitle="Workspace redesign - Q3 release"
        dueLabel="DUE FRI 12 SEP"
        subtasks={SUBTASK_LABELS.map((label, index) => ({
          label,
          done: index < current.doneCount,
        }))}
        people={[
          { initials: "AM", name: "Ada Merritt" },
          { initials: "JK", name: "Jonas Keller" },
          { initials: "SV", name: "Sara Vidal" },
          { initials: "TP", name: "Tomas Prieto" },
          { initials: "RN", name: "Ruth Nguyen" },
        ]}
        status={status}
        onStatusChange={(next) => {
          loop.handOver()
          setStatus(next)
        }}
        links={[
          { label: "Project brief", href: "#" },
          { label: "Design file", href: "#" },
        ]}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
      >
        STATUS {status.replace("-", " ").toUpperCase()} - {current.doneCount}/
        {SUBTASK_LABELS.length} DONE - TAP SHOW DETAILS TO EXPAND
      </p>
    </div>
  )
}
