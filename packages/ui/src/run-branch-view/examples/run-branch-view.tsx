import * as React from "react"

import { RunBranchView } from "@kumi/ui/run-branch-view"
import type { RunBranch } from "@kumi/ui/run-branch-view"

const INITIAL: RunBranch[] = [
  { id: "main", label: "main", agent: "Atlas", status: "current", head: "cp_42", updatedAt: "09:41", detail: "Main line — settings consolidation in progress." },
  { id: "beta", label: "beta-try", agent: "Bea", status: "running", head: "cp_38", updatedAt: "09:36", detail: "Trying the compact layout variant." },
  { id: "docs", label: "docs-pass", agent: "Atlas", status: "done", head: "cp_35", updatedAt: "09:12", detail: "Documentation pass, merged back at cp_35." },
]

/* Living demo: a calm autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, and renders a
   static representative state under reduced motion. Deterministic; the
   timer is cleaned up on unmount. */
function useLivingLoop(
  count: number,
  options: { initial?: number; intervalMs?: number; pauseOnFocus?: boolean } = {},
) {
  const { initial = 0, intervalMs = 2600, pauseOnFocus = true } = options
  const [frame, setFrame] = React.useState(initial)
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )
  React.useEffect(() => {
    if (reducedMotion || held || handedOver || count <= 1) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [reducedMotion, held, handedOver, count, intervalMs])
  return {
    frame: reducedMotion ? initial : frame % count,
    live: !reducedMotion && !handedOver,
    held,
    takeOver: () => setHandedOver(true),
    wrapperProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      ...(pauseOnFocus
        ? { onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
        : {}),
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function RunBranchViewDemo() {
  const living = useLivingLoop(INITIAL.length)
  const [branches, setBranches] = React.useState(INITIAL)
  const [picked, setPicked] = React.useState<string | null>(null)
  const [log, setLog] = React.useState("Select a branch, or fork one to add it here.")
  const selectedId = picked ?? branches[living.frame % branches.length]?.id

  function fork(id: string) {
    living.takeOver()
    const source = branches.find((b) => b.id === id)
    if (!source) return
    const label = `${source.label}-fork`
    setBranches((prev) => [
      ...prev.map((b) => (b.status === "current" ? { ...b, status: "running" as const } : b)),
      { id: `fork-${label}`, label, agent: source.agent, status: "current" as const, head: source.head, updatedAt: "now", detail: `Forked from ${source.label} at ${source.head ?? "its head"}.` },
    ])
    setPicked(`fork-${label}`)
    setLog(`Forked ${source.label} → ${label} is now the current branch.`)
  }

  return (
    <div {...living.wrapperProps} className="flex w-full max-w-lg flex-col gap-3">
      <RunBranchView
        branches={branches}
        selectedBranchId={selectedId}
        currentBranchId={branches.find((b) => b.status === "current")?.id}
        onSelectBranch={(id) => {
          living.takeOver()
          setPicked(id)
          setLog(`Selected ${id}.`)
        }}
        onForkBranch={fork}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
