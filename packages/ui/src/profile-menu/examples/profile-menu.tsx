import * as React from "react"

import { ProfileMenu } from "@kumi/ui/profile-menu"

const COMPLETION_STEPS = [60, 75, 90]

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

export default function ProfileMenuDemo() {
  const loop = useLivingLoop(COMPLETION_STEPS.length)
  const [lastAction, setLastAction] = React.useState<string | null>(null)
  const completion = COMPLETION_STEPS[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      className="flex w-full max-w-md flex-col gap-4"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-card px-4 py-3 shadow-[var(--shadow-card)]">
        <span className="text-sm font-normal text-foreground">Acme workspace</span>
        <ProfileMenu
          user={{
            name: "Ada Merritt",
            email: "ada@acme.example",
            initials: "AM",
            plan: "TEAM",
          }}
          profileCompletion={completion}
          onOpenChange={(open) => {
            if (open) loop.handOver()
          }}
          onSelect={(item) => {
            loop.handOver()
            setLastAction(item.label)
          }}
        />
      </div>
      <p
        key={lastAction ?? `profile-${completion}`}
        className="s02-overlay-in font-dotmatrix text-xs text-muted-foreground"
      >
        {lastAction
          ? `LAST ACTION - ${lastAction.toUpperCase()}`
          : `PROFILE ${completion}% - OPEN THE AVATAR MENU`}
      </p>
    </div>
  )
}
