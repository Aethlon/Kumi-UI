import * as React from "react"

import { CommitTrail, type CommitTrailCommit } from "@kumi/ui/commit-trail"

const LOOP_MS = 2600

const BASE: CommitTrailCommit[] = [
  { hash: "a013f42", message: "Add inline diff review for prose suggestions", author: "jenit", time: "2h ago", tag: "feat", additions: 143, deletions: 37 },
  { hash: "9c2bd18", message: "Fix strike-through color on rejected deletions", author: "marisol", time: "5h ago", tag: "fix", additions: 6, deletions: 4 },
  { hash: "41de907", message: "Bump token scale and refresh catalog", author: "jenit", time: "Yesterday", tag: "chore", additions: 21, deletions: 21 },
  { hash: "7b8a1d3", message: "Seed diff timeline and commit trail primitives", author: "theo", time: "2d ago", additions: 312, deletions: 58 },
]

const PHASES: CommitTrailCommit[][] = [
  BASE,
  [
    { hash: "e51c9a0", message: "Guard comment composer against empty drafts", author: "priya", time: "12m ago", tag: "fix", additions: 18, deletions: 3 },
    ...BASE.slice(0, 3),
  ],
  [
    { hash: "f09d114", message: "Add staged composer reveal for reply threads", author: "jenit", time: "4m ago", tag: "feat", additions: 96, deletions: 12 },
    { hash: "e51c9a0", message: "Guard comment composer against empty drafts", author: "priya", time: "12m ago", tag: "fix", additions: 18, deletions: 3 },
    ...BASE.slice(0, 2),
  ],
]

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export default function CommitTrailDemo() {
  const [phase, setPhase] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => setPhase((p) => (p + 1) % PHASES.length), LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <CommitTrail key={PHASES[phase]?.[0]?.hash ?? phase} commits={PHASES[phase] ?? BASE} />
    </div>
  )
}
