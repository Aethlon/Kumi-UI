import * as React from "react"

import { RepoPanel } from "@kumi/ui/repo-panel"

const BRANCHES = [
  { name: "main", commits: 1482 },
  { name: "run/A101", commits: 14 },
  { name: "feat/delegate-picker", commits: 7 },
  { name: "docs/agents", commits: 3 },
]

/* Living example: a calm deterministic loop of the primary state change.
   Pauses on hover/focus, hands over permanently on interaction, and never
   runs under prefers-reduced-motion (the static phase renders instead). */
function useLivingLoop(tick: (() => void) | null, intervalMs = 2600) {
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!tick || held || handedOver || reducedMotion) return
    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [tick, held, handedOver, reducedMotion, intervalMs])

  return {
    loopProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocusCapture: () => setHeld(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
      },
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function RepoPanelExample() {
  const [index, setIndex] = React.useState(0)
  const [opened, setOpened] = React.useState(false)
  const branch = BRANCHES[index]?.name ?? "main"

  const tick = React.useCallback(
    () => setIndex((current) => (current + 1) % BRANCHES.length),
    [],
  )
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="flex w-full flex-col gap-3" {...loopProps}>
      <RepoPanel
        owner="Aethlon"
        name="Kumi-UI"
        description="Obsidian component library for agentic interfaces"
        defaultBranch="main"
        branch={branch}
        onBranchChange={(name) => {
          const next = BRANCHES.findIndex((entry) => entry.name === name)
          if (next >= 0) setIndex(next)
        }}
        onOpen={() => setOpened(true)}
        branches={BRANCHES}
        filesCount={974}
        commits={1482}
        language="TypeScript"
        visibility="public"
        updatedAt="2h ago"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        BRANCH / {branch.toUpperCase()}
        {opened ? " · REPO OPENED" : ""}
      </p>
    </div>
  )
}
