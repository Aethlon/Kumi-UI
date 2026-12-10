import * as React from "react"

import { RewindBranches } from "@kumi/ui/rewind-branches"

const CHECKPOINTS = [
  { id: "cp1", label: "Plan approved", time: "00:01:12" },
  { id: "cp2", label: "Token rotation patched", time: "00:04:48" },
  { id: "cp3", label: "Auth tests green", time: "00:07:20" },
  { id: "cp4", label: "Deploy requested", time: "00:09:02" },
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

export default function RewindBranchesDemo() {
  const living = useLivingLoop(CHECKPOINTS.length, { initial: 1 })
  const [picked, setPicked] = React.useState<string | null>(null)
  const active = picked ?? CHECKPOINTS[living.frame].id

  return (
    <div {...living.wrapperProps} className="grid w-full max-w-2xl gap-2">
      <RewindBranches
        checkpoints={CHECKPOINTS}
        activeId={active}
        onSelect={(id) => {
          living.takeOver()
          setPicked(id)
        }}
        newAttempt={["Retry with narrower scope", "Re-run auth tests"]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        SELECTED / {active}
      </p>
    </div>
  )
}
