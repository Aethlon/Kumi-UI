import * as React from "react"
import { TreeStructure } from "@phosphor-icons/react"

import { RegionLandmark } from "@kumi/ui/region-landmark"

const ELEMENTS = ["section", "article", "aside"] as const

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

export default function RegionLandmarkDemo() {
  const loop = useLivingLoop(ELEMENTS.length)
  const element = ELEMENTS[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      data-element={element}
      className="flex w-full min-w-0 flex-col gap-3"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      <RegionLandmark
        key={element}
        as={element}
        eyebrow="Region"
        icon={<TreeStructure size={16} weight="light" aria-hidden />}
        title="Workspace overview"
        description="The same frame, announced correctly by assistive technology."
        footer={
          <span className="font-dotmatrix text-xs text-muted-foreground">
            LANDMARK / {element.toUpperCase()} - HEADING / H2 WIRED
          </span>
        }
        className="s02-overlay-in"
      >
        <p className="text-sm font-normal text-muted-foreground">
          Body copy lives inside the landmark. The element cycles by itself and
          the region keeps its accessible name.
        </p>
      </RegionLandmark>
    </div>
  )
}
