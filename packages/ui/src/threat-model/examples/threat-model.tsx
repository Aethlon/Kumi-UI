import * as React from "react"

import { ThreatModel, type ThreatFlow } from "@kumi/ui/threat-model"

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

const NODES = [
  { id: "user", label: "User", kind: "actor", trust: "untrusted" },
  { id: "browser", label: "Browser app", kind: "process", trust: "untrusted" },
  { id: "idp", label: "External IdP", kind: "external", trust: "untrusted" },
  { id: "gateway", label: "API gateway", kind: "process", trust: "trusted" },
  { id: "auth", label: "Auth service", kind: "process", trust: "trusted" },
  { id: "tokens", label: "Token store", kind: "store", trust: "trusted" },
  { id: "audit", label: "Audit log", kind: "store", trust: "trusted" },
] as const

const FLOW_PHASES: ThreatFlow[][] = [
  [
    { from: "user", to: "browser", label: "credentials", risk: "warn" },
    { from: "browser", to: "gateway", label: "session cookie" },
    { from: "gateway", to: "auth", label: "refresh grant" },
    { from: "auth", to: "tokens", label: "signing keys", risk: "high" },
    { from: "idp", to: "auth", label: "id_token", risk: "warn" },
    { from: "auth", to: "audit", label: "audit event" },
    { from: "tokens", to: "gateway", label: "token lookup", risk: "warn" },
  ],
  [
    { from: "user", to: "browser", label: "credentials" },
    { from: "browser", to: "gateway", label: "session cookie" },
    { from: "gateway", to: "auth", label: "refresh grant" },
    { from: "auth", to: "tokens", label: "signing keys" },
    { from: "idp", to: "auth", label: "id_token", risk: "high" },
    { from: "auth", to: "audit", label: "audit event" },
    { from: "tokens", to: "gateway", label: "token lookup", risk: "warn" },
  ],
  [
    { from: "user", to: "browser", label: "credentials", risk: "warn" },
    { from: "browser", to: "gateway", label: "session cookie" },
    { from: "gateway", to: "auth", label: "refresh grant" },
    { from: "auth", to: "tokens", label: "signing keys" },
    { from: "idp", to: "auth", label: "id_token" },
    { from: "auth", to: "audit", label: "audit event" },
    { from: "tokens", to: "gateway", label: "token lookup", risk: "high" },
  ],
]

export default function ThreatModelDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % FLOW_PHASES.length))

  return (
    <div {...loop.loopProps} className="w-full">
      <ThreatModel
        trustedLabel="Trusted zone"
        untrustedLabel="Public zone"
        nodes={[...NODES]}
        flows={FLOW_PHASES[stage] ?? FLOW_PHASES[0]}
      />
    </div>
  )
}
