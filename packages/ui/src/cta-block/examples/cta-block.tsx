import * as React from "react"

import { CtaBlock } from "@kumi/ui/cta-block"
import { useDemoValues } from "@kumi/ui/playground"

type Surface = "flat" | "tonal"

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

export function CtaBlockExample() {
  const v = useDemoValues<{ surface: Surface; disabled: boolean }>("cta-block")
  const [surface, setSurface] = React.useState<Surface>(v.surface)
  const [primaryClicks, setPrimaryClicks] = React.useState(0)
  const [secondaryClicks, setSecondaryClicks] = React.useState(0)
  const loop = useLivingLoop(() =>
    setSurface((current) => (current === "tonal" ? "flat" : "tonal")),
  )

  /* A playground change is a user interaction too: hand over so the loop
     never overrides the Customize dock below the stage. */
  const seenSurface = React.useRef(v.surface)
  const seenDisabled = React.useRef(v.disabled)
  React.useEffect(() => {
    if (seenSurface.current !== v.surface) {
      seenSurface.current = v.surface
      setSurface(v.surface)
      loop.handOver()
    }
    if (seenDisabled.current !== v.disabled) {
      seenDisabled.current = v.disabled
      loop.handOver()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v.surface, v.disabled])

  return (
    <div {...loop.loopProps} className="flex w-full flex-col gap-4">
      <CtaBlock
        surface={surface}
        disabled={v.disabled}
        eyebrow="START IN MINUTES"
        title="Ship your next agent workflow today"
        description="Compose the band, wire the primary action, and let the secondary ghost link carry the quieter path · no gradient fill needed."
        primaryLabel="Get started"
        onPrimaryClick={() => {
          loop.handOver()
          setPrimaryClicks((count) => count + 1)
        }}
        secondaryLabel="Talk to sales"
        onSecondaryClick={() => {
          loop.handOver()
          setSecondaryClicks((count) => count + 1)
        }}
        meta={`PRIMARY CLICKS · ${primaryClicks} · SECONDARY CLICKS · ${secondaryClicks}`}
      />
    </div>
  )
}

export default CtaBlockExample
