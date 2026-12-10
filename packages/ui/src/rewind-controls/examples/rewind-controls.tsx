import * as React from "react"

import { RewindControls } from "@kumi/ui/rewind-controls"
import type { RewindStep } from "@kumi/ui/rewind-controls"

const STEPS: RewindStep[] = [
  { id: "s1", label: "Plan approved", time: "00:01:12" },
  { id: "s2", label: "Files mapped", time: "00:03:40" },
  { id: "s3", label: "First patch applied", time: "00:06:05" },
  { id: "s4", label: "Tests run", time: "00:07:48" },
  { id: "s5", label: "Review requested", time: "00:09:31" },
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

export default function RewindControlsDemo() {
  const living = useLivingLoop(STEPS.length, { initial: 1 })
  const [picked, setPicked] = React.useState<number | null>(null)
  const [log, setLog] = React.useState("At step 2 — Files mapped.")
  const index = picked ?? living.frame

  return (
    <div {...living.wrapperProps} className="flex w-full max-w-lg flex-col gap-3">
      <RewindControls
        steps={STEPS}
        value={index}
        onChange={(i, step) => {
          living.takeOver()
          setPicked(i)
          setLog(`Scrubbed to step ${i + 1} — ${step.label}.`)
        }}
        onRewind={(_i, step) => {
          living.takeOver()
          setLog(`Rewound run to ${step.id} (${step.label}).`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
