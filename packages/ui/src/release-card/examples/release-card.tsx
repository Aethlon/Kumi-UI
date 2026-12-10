import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ReleaseCard } from "@kumi/ui/release-card"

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

export function ReleaseCardExample() {
  const [outdated, setOutdated] = React.useState(false)
  const tick = React.useCallback(() => setOutdated((value) => !value), [])
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="grid w-full max-w-md gap-3" {...loopProps}>
      <ReleaseCard
        title="Kumi UI"
        version="v2.4.1"
        channel="stable"
        status={outdated ? "outdated" : "latest"}
        releasedAt="Dec 10, 2026"
        highlights={[
          "Ten new ops cards for builds, deploys, and incidents",
          "Registry builds are faster on cold cache",
        ]}
        notesHref="/releases/v2.4.1"
      />
      <ReleaseCard
        title="Kumi UI"
        version="v2.5.0-beta.2"
        channel="beta"
        status="draft"
        releasedAt="Dec 12, 2026"
        highlights={["Preview: streaming diagnostics runs"]}
        notesHref="/releases/v2.5.0-beta.2"
        notesLabel="Beta notes"
      />
      <div className="flex">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setOutdated((value) => !value)}
        >
          {outdated ? "Mark latest" : "Mark outdated"}
        </Button>
      </div>
    </div>
  )
}

export default ReleaseCardExample
