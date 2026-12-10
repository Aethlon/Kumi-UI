import * as React from "react"

import { PrCard } from "@kumi/ui/pr-card"
import { Button } from "@kumi/ui/button"

const PRS = [
  {
    number: 248,
    title: "feat(diff): gutter-numbered diff viewer pro",
    status: "open" as const,
    author: "jenit",
    branch: "feat/diff-viewer-pro",
    checks: { passed: 11, total: 14, failed: 1 },
    additions: 612,
    deletions: 84,
    filesChanged: 9,
  },
  {
    number: 247,
    title: "fix(theme): matte surfaces in light mode",
    status: "merged" as const,
    author: "mina",
    branch: "fix/light-matte",
    checks: { passed: 14, total: 14 },
    additions: 31,
    deletions: 19,
    filesChanged: 3,
  },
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

export default function PrCardDemo() {
  const [checks, setChecks] = React.useState(PRS[0].checks)
  const [opened, setOpened] = React.useState("Select a pull request")

  const tick = React.useCallback(
    () =>
      setChecks((current) =>
        current.passed === current.total ? PRS[0].checks : { passed: 14, total: 14, failed: 0 },
      ),
    [],
  )
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="flex w-full max-w-md flex-col gap-2" {...loopProps}>
      <PrCard {...PRS[0]} checks={checks} onOpen={(n) => setOpened(`Opened #${n}`)} />
      <PrCard {...PRS[1]} onOpen={(n) => setOpened(`Opened #${n}`)} />
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setChecks({ passed: 14, total: 14, failed: 0 })}
        >
          Mark checks passing
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {opened}
        </p>
      </div>
    </div>
  )
}
