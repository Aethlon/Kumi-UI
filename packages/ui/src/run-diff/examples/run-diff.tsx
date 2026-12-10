import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunDiff, type RunDiffFile } from "@kumi/ui/run-diff"

const SEED: RunDiffFile[] = [
  { path: "src/agent/plan.ts", status: "modified", additions: 42, deletions: 9 },
  { path: "src/agent/tools/search.ts", status: "modified", additions: 18, deletions: 31 },
  { path: "src/agent/tools/legacy-fetch.ts", status: "deleted", additions: 0, deletions: 64 },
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

export default function RunDiffDemo() {
  const living = useLivingLoop(SEED.length)
  const [extra, setExtra] = React.useState<RunDiffFile | null>(null)
  const [path, setPath] = React.useState("none")
  const rotated = [...SEED.slice(living.frame), ...SEED.slice(0, living.frame)]
  const files = extra ? [...SEED, extra] : rotated

  return (
    <div {...living.wrapperProps} className="flex w-full min-w-0 flex-col gap-3">
      <RunDiff files={files} runsChanged={2} subtitle="RUN-0420 vs RUN-0417" onSelect={(file) => setPath(file.path)} />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={Boolean(extra)}
          onClick={() => {
            living.takeOver()
            setExtra({ path: "src/agent/verify.ts", status: "added", additions: 27, deletions: 0 })
          }}
        >
          Simulate added file
        </Button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {path.toUpperCase()}
        </p>
      </div>
    </div>
  )
}
