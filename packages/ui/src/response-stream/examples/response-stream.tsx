import * as React from "react"

import { ResponseStream } from "@kumi/ui/response-stream"
import type { ResponseStreamState } from "@kumi/ui/response-stream"

const ANSWER =
  "I found the stale grant in auth/tokens.ts: service accounts still get a 30-day refresh token with the admin scope baked in. The fix narrows the scope to auth:read, cuts the TTL to 14 days, and rotates the token on every use. Stop me any time and queue a note - I will pick up from the exact character where the stream paused, and the note rides along with the next chunk."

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

export default function ResponseStreamDemo() {
  const [runId, setRunId] = React.useState(0)
  const [state, setState] = React.useState<ResponseStreamState>("streaming")

  const tick = React.useCallback(() => {
    if (state === "done" || state === "stopped" || state === "failed") {
      setRunId((id) => id + 1)
    }
  }, [state])
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="w-full max-w-xl" {...loopProps}>
      <ResponseStream key={runId} text={ANSWER} onStateChange={setState} />
    </div>
  )
}
