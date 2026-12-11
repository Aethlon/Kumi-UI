import * as React from "react"

import { ThreatCard, type ThreatCardSeverity } from "@kumi/ui/threat-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const SEVERITIES: ThreatCardSeverity[] = ["low", "medium", "high", "critical"]
const CONFIDENCE: Record<ThreatCardSeverity, number> = {
  low: 38,
  medium: 64,
  high: 86,
  critical: 94,
}

export function ThreatCardExample() {
  const [ack, setAck] = React.useState(false)
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % SEVERITIES.length))
  const severity = SEVERITIES[stage] ?? "medium"

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <ThreatCard
        title="Credential stuffing campaign"
        actor="APT-KESTREL"
        threatType="Account takeover"
        severity="high"
        confidence={86}
        status="Active"
        indicatorCount={142}
        description="Distributed login attempts against customer accounts from rotating proxies."
        acknowledged={ack}
        onAcknowledge={() => setAck(true)}
      />
      <ThreatCard
        title="Phishing kit reuse"
        actor="UNKNOWN"
        threatType="Social engineering"
        severity={severity}
        confidence={CONFIDENCE[severity]}
        indicatorCount={18}
      />
    </div>
  )
}

export default ThreatCardExample
