import * as React from "react"

import { RunExport, type RunExportFormat } from "@kumi/ui/run-export"

const FORMAT_ORDERS: RunExportFormat[][] = [
  ["csv", "json"],
  ["json", "csv"],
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

export default function RunExportDemo() {
  const living = useLivingLoop(FORMAT_ORDERS.length)
  const [last, setLast] = React.useState<RunExportFormat | "none">("none")
  const [copies, setCopies] = React.useState(0)

  return (
    <div {...living.wrapperProps} className="flex w-full min-w-0 flex-col gap-3">
      <RunExport
        key={living.frame}
        runId="RUN-0420"
        formats={FORMAT_ORDERS[living.frame]}
        onExport={(format) => setLast(format)}
        onCopy={() => setCopies((n) => n + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase tabular-nums">
        LAST EXPORT / {last} · COPIES {copies}
      </p>
    </div>
  )
}
