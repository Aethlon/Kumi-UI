import * as React from "react"

import { CommitCard } from "@kumi/ui/commit-card"
import { cn } from "@kumi/utils"

const COMMITS = [
  { sha: "a013f9c", message: "feat(diff): add gutter-numbered diff viewer", author: "Jenit Patel", date: "2h ago", additions: 148, deletions: 22, verified: true },
  { sha: "7be21d0", message: "fix(theme): keep obsidian matte in light mode", author: "Mina Rao", date: "5h ago", additions: 9, deletions: 14 },
  { sha: "c44ab81", message: "docs(agents): document patch view copy flow", author: "Jenit Patel", date: "1d ago", additions: 41, deletions: 4, verified: true },
]

const LOOP_MS = 2600

/* Living demo loop: moves the selected commit every 2.6s. Hover/focus pauses
   it, any select hands over for good, and reduced motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function CommitCardDemo() {
  const [selected, setSelected] = React.useState(COMMITS[0]!.sha)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setSelected((prev) => {
      const current = COMMITS.findIndex((commit) => commit.sha === prev)
      return COMMITS[(current + 1) % COMMITS.length]!.sha
    }),
  )

  return (
    <div className="flex w-full max-w-md flex-col gap-2" {...pauseProps}>
      {COMMITS.map((commit) => (
        <CommitCard
          key={commit.sha}
          {...commit}
          aria-pressed={selected === commit.sha}
          className={cn(
            "transition-shadow duration-200 ease-[var(--ease-snappy)]",
            selected === commit.sha && "ring-1 ring-brand/45",
          )}
          onSelect={(sha) => {
            handOver()
            setSelected(sha)
          }}
        />
      ))}
      <p aria-live="polite" className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Selected · {selected}
      </p>
    </div>
  )
}
