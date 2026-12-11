import * as React from "react"

import { AuditCardPro } from "@kumi/ui/audit-card-pro"

/* Living preview: cycles the first entry unverified -> verified on a 2.6s
   loop (remounting replays its initial state). Pauses on hover/focus, hands
   over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function AuditCardProExample() {
  const [verifiedCount, setVerifiedCount] = React.useState(0)
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % 2))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <AuditCardPro
        key={stage}
        actor={{ name: "Mara Jensen", role: "Data steward" }}
        action="exported dataset"
        target="customer_export_2026.csv · 4,182 rows"
        timestamp="2026-09-14 · 08:42 UTC"
        hash="sha256 · 9f2c7a…a41b"
        location="eu-west-1"
        defaultVerified={stage === 1}
        onVerifyChange={(verified) => {
          loop.handOver()
          setVerifiedCount((prev) => (verified ? prev + 1 : Math.max(0, prev - 1)))
        }}
      />
      <AuditCardPro
        actor={{ name: "System policy", role: "Automation", initials: "SY" }}
        action="rotated signing key"
        target="Signing key set v14 retired"
        timestamp="2026-09-13 · 23:05 UTC"
        hash="sha256 · 04be91…77d0"
        status="flagged"
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {verifiedCount} VERIFIED IN THIS SESSION
      </p>
    </div>
  )
}

export default AuditCardProExample
