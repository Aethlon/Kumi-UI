import * as React from "react"

import { SignupPage } from "@kumi/ui/signup-page"

const STAT_SETS = [
  [
    { label: "Workspaces", value: "12,408" },
    { label: "Agents online", value: "3,906" },
    { label: "Tasks shipped", value: "48.2K" },
  ],
  [
    { label: "Workspaces", value: "12,431" },
    { label: "Agents online", value: "3,948" },
    { label: "Tasks shipped", value: "48.6K" },
  ],
  [
    { label: "Workspaces", value: "12,455" },
    { label: "Agents online", value: "3,972" },
    { label: "Tasks shipped", value: "49.1K" },
  ],
]

/* Living example helpers: a calm deterministic loop that pauses on hover or
   focus, hands over permanently on interaction, and never runs when the user
   prefers reduced motion. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return reduced
}

function useLivingLoop(steps: number, intervalMs = 2600) {
  const reduced = usePrefersReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (reduced || held || paused) return
    const id = window.setInterval(
      () => setStep((value) => (value + 1) % steps),
      intervalMs,
    )
    return () => window.clearInterval(id)
  }, [reduced, held, paused, steps, intervalMs])

  return {
    step: reduced ? 0 : step,
    reduced,
    held,
    handOver: () => setHeld(true),
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    status: held ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "playing",
  }
}

export default function SignupPageDemo() {
  const loop = useLivingLoop(STAT_SETS.length)

  return (
    <div
      data-autoplay={loop.status}
      className="w-full max-w-4xl"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      <SignupPage stats={STAT_SETS[loop.step]} />
    </div>
  )
}
