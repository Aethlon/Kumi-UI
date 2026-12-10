import * as React from "react"

import { BranchPanel, type BranchPanelBranch } from "@kumi/ui/branch-panel"

const BRANCHES: BranchPanelBranch[] = [
  { id: "main", name: "main", current: true, ahead: 0, behind: 0, upstream: "origin/main", updatedAt: "2h ago" },
  { id: "feat-diff", name: "feat/diff-viewer-pro", ahead: 3, behind: 1, upstream: "origin/feat/diff-viewer-pro", updatedAt: "12m ago" },
  { id: "fix-tests", name: "fix/flaky-tests", ahead: 1, behind: 4, upstream: "origin/fix/flaky-tests", updatedAt: "1d ago" },
  { id: "docs", name: "docs/agents", ahead: 0, behind: 0, updatedAt: "3d ago" },
]
const INTERVAL = 2600

/* Living example: the selected branch cycles. Hover/focus pauses, choosing a
   branch hands over for good, reduced motion pins the first frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, rootProps }
}

export default function BranchPanelDemo() {
  const { phase, rootProps } = useLivingCycle(BRANCHES.length)
  const [chosen, setChosen] = React.useState<BranchPanelBranch | null>(null)
  const selected = chosen ?? BRANCHES[phase]

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...rootProps}>
      <BranchPanel branches={BRANCHES} selectedId={selected.id} onSelect={setChosen} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Selected: {selected.name}
      </p>
    </div>
  )
}
