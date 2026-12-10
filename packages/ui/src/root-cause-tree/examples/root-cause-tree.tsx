import * as React from "react"

import { RootCauseTree } from "@kumi/ui/root-cause-tree"
import type { RootCauseHypothesis, RootCauseStatus } from "@kumi/ui/root-cause-tree"

const BASE: RootCauseHypothesis[] = [
  {
    label: "Bad build artefact",
    status: "ruled-out",
    detail: "Same artefact passes locally and in staging.",
  },
  {
    label: "Token endpoint returning 503",
    status: "confirmed",
    detail: "Auth service saturated after the refresh-token rotation; health checks time out before boot finishes.",
  },
  {
    label: "Migration holding a lock",
    status: "checking",
    detail: "Waiting on the database lock graph from the last two deploys.",
  },
  {
    label: "Load balancer misroute",
    status: "ruled-out",
    detail: "Traffic split matches the release manifest.",
  },
]

const STATUS_CYCLE: RootCauseStatus[] = ["checking", "confirmed", "ruled-out"]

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

export default function RootCauseTreeDemo() {
  const living = useLivingLoop(STATUS_CYCLE.length)
  const hypotheses = BASE.map((hypothesis, index) =>
    index === 2 ? { ...hypothesis, status: STATUS_CYCLE[living.frame] } : hypothesis,
  )

  return (
    <div {...living.wrapperProps} className="w-full max-w-xl">
      <RootCauseTree
        failure="New deploys failing health checks"
        hypotheses={hypotheses}
      />
    </div>
  )
}
