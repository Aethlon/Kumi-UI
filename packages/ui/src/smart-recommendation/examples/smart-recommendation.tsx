import * as React from "react"

import { SmartRecommendation } from "@kumi/ui/smart-recommendation"

const RECOMMENDATIONS = [
  {
    id: "rollback",
    label: "Roll back",
    title: "Roll back RELAY-0420 to the last stable config",
    body: "The retry storm started with the 14:02 config push. Rolling back restores the previous backoff in minutes and keeps checkout stable while the patch is reviewed.",
    confidence: 0.87,
  },
  {
    id: "patch",
    label: "Patch retry",
    title: "Ship the retry backoff patch to checkout",
    body: "Cap jittered retries at three attempts and spread them over the existing backoff window. Fixes the storm without a rollback, but needs a staged rollout first.",
    confidence: 0.74,
  },
  {
    id: "escalate",
    label: "Escalate",
    title: "Escalate RELAY-0420 to the on-call engineer",
    body: "Hand the trace bundle and the drafted patch to on-call. Safest for blameless review, but checkout stays degraded until someone picks it up.",
    confidence: 0.52,
  },
]

export default function SmartRecommendationDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const index = step % RECOMMENDATIONS.length

  // Calm autoplay: move the selected alternative every 2.6s (the card is
  // remounted on `defaultIndex`, the same state a pill click drives).
  // Pauses on hover/focus, hands over permanently on the first pointer or
  // click interaction, and stays on the first suggestion under reduced
  // motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => value + 1), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="w-full min-w-0 max-w-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <SmartRecommendation
        key={index}
        recommendations={RECOMMENDATIONS}
        defaultIndex={index}
      />
    </div>
  )
}
