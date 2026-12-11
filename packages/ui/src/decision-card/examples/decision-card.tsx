import * as React from "react"

import { DecisionCard } from "@kumi/ui/decision-card"

const OPTIONS = [
  { id: "ship", label: "Ship now", description: "Deploy RELAY-0420 with the new configuration" },
  { id: "canary", label: "Canary first", description: "Roll out to one relay, watch metrics for an hour" },
  { id: "hold", label: "Hold", description: "Wait for the Explorer review to finish" },
] as const

export default function DecisionCardDemo() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(1)
  const [note, setNote] = React.useState("")

  // Calm autoplay: the preselected option advances every 2.6s (ship →
  // canary → hold → ship). Pauses on hover/focus, hands over permanently
  // on the first pointer or keyboard interaction, never runs under
  // prefers-reduced-motion (then the canary preselection stays static).
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => (value + 1) % OPTIONS.length), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  const current = OPTIONS[step]

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <DecisionCard
        key={current.id}
        prompt="Ship the settings consolidation to production?"
        options={[...OPTIONS]}
        defaultSelectedId={current.id}
        onSubmit={(selectedId, customText) => {
          setStopped(true)
          setNote(
            selectedId
              ? `Submitted: ${OPTIONS.find((option) => option.id === selectedId)?.label ?? selectedId}`
              : customText
                ? `Custom answer sent: ${customText}`
                : "Declined — nothing sent",
          )
        }}
      />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        {note || `preselected: ${current.label}`}
      </span>
    </div>
  )
}
