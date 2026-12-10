import * as React from "react"

import { RetryPolicyCard } from "@kumi/ui/retry-policy-card"
import type { RetryPolicy } from "@kumi/ui/retry-policy-card"

const PRESETS: Partial<RetryPolicy>[] = [
  { maxRetries: 4, strategy: "exponential", baseDelayMs: 750, jitter: true },
  { maxRetries: 5, strategy: "fixed", baseDelayMs: 1250, jitter: false },
  { maxRetries: 2, strategy: "exponential", baseDelayMs: 250, jitter: true },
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

export default function RetryPolicyCardDemo() {
  const living = useLivingLoop(PRESETS.length)

  return (
    <div {...living.wrapperProps} className="grid w-full max-w-md gap-2">
      <RetryPolicyCard
        key={living.frame}
        defaultPolicy={PRESETS[living.frame]}
        onSave={() => undefined}
      />
      <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        AUTOPLAY · {living.live ? `PRESET ${living.frame + 1} / ${PRESETS.length}` : "HANDED OVER"}
      </p>
    </div>
  )
}
