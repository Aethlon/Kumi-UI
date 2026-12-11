import * as React from "react"

import { JumpToMessage, type JumpTarget } from "@kumi/ui/jump-to-message"

const TARGETS: JumpTarget[] = [
  { id: "m1", label: "Priya — Cutover is Friday 16:00 UTC", meta: "08:42" },
  { id: "m2", label: "Marcus — Backfill finished in EU", meta: "09:01" },
  { id: "m3", label: "You — Move the freeze to Wednesday?", meta: "09:05" },
  { id: "m4", label: "Agent — Staging resets nightly", meta: "07:15" },
]

export function JumpToMessageExample() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const [readout, setReadout] = React.useState<string>("No jump yet")
  const hostRef = React.useRef<HTMLDivElement>(null)

  // Calm autoplay: press the real trigger every 2.6s so the menu stages
  // open and closed. Pauses on hover/focus, hands over permanently on the
  // first pointer press, and never runs under prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      hostRef.current
        ?.querySelector<HTMLButtonElement>('[data-slot="jump-to-message"] > button')
        ?.click()
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      ref={hostRef}
      className="flex w-full max-w-xl flex-col items-start gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <JumpToMessage
        targets={TARGETS}
        onJump={(target) => {
          setStopped(true)
          setReadout(`Jump requested: ${target.label}`)
        }}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {readout}
      </p>
    </div>
  )
}

export default JumpToMessageExample
