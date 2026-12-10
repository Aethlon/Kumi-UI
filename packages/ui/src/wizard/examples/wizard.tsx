import { useEffect, useRef, useState } from "react"

import { Wizard } from "@kumi/ui/wizard"

const BODIES = [
  "Name the workspace and pick the region your relays will run in.",
  "Connect relay-07 and grant the planner read access.",
  "Review the setup, then launch the first run.",
]

/* Living example: advances the flow every 2.6s, pauses on hover/focus, hands
   over as soon as the user clicks Back/Next, and parks under reduced motion. */
function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const advanceRef = useRef(advance)

  useEffect(() => {
    advanceRef.current = advance
  })

  useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    handOver: () => setHandedOver(true),
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

export default function WizardDemo() {
  const [step, setStep] = useState(0)
  const loop = useLivingLoop(() => setStep((current) => (current + 1) % BODIES.length))

  return (
    <div {...loop.bind}>
      <Wizard
        steps={[
          { title: "Workspace", description: "Name and region" },
          { title: "Relay", description: "Connect a relay" },
          { title: "Review", description: "Check and launch" },
        ]}
        step={step}
        onStepChange={setStep}
        onComplete={() => setStep(0)}
      >
        {(current) => (
          <div className="grid gap-2">
            <p className="text-sm font-normal text-muted-foreground">{BODIES[current]}</p>
            <p className="font-dotmatrix text-xs text-muted-foreground">STEP {current + 1} OF 3</p>
          </div>
        )}
      </Wizard>
    </div>
  )
}
