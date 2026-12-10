import * as React from "react"

import { RunClone } from "@kumi/ui/run-clone"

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

export default function RunCloneDemo() {
  const living = useLivingLoop(2, { pauseOnFocus: false })
  const hostRef = React.useRef<HTMLDivElement>(null)
  const [last, setLast] = React.useState("none")
  const [clones, setClones] = React.useState(0)

  React.useEffect(() => {
    const host = hostRef.current
    if (!host || !living.live || living.held) return
    const buttons = Array.from(host.querySelectorAll("button"))
    const action = ["Clone run", "Confirm clone", "Clone again"]
      .map((label) => buttons.find((button) => button.textContent?.includes(label)))
      .find(Boolean)
    action?.click()
  }, [living.frame, living.live, living.held])

  return (
    <div ref={hostRef} {...living.wrapperProps} className="flex w-full min-w-0 flex-col gap-3">
      <RunClone
        runId="RUN-0420"
        onClone={(name) => {
          setLast(name)
          setClones((n) => n + 1)
        }}
      />
      <p aria-live="polite" className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">
        LAST CLONE / {last.toUpperCase()} · CLONES {clones}
      </p>
    </div>
  )
}
