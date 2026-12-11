import * as React from "react"

import { Banner } from "@kumi/ui/banner"
import { Button } from "@kumi/ui/button"

const READINGS = [
  { variant: "brand" as const, text: "Agent run #2048 is live \u2014 vector search in progress." },
  { variant: "destructive" as const, text: "Relay offline. Retry window closing." },
]

export default function BannerDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setIndex((value) => (value + 1) % READINGS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const reading = READINGS[index]

  return (
    <div
      className="grid w-full max-w-lg gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <Banner
        key={reading.variant}
        variant={reading.variant}
        dismissible
        onDismiss={() => setHandedOver(true)}
        action={
          reading.variant === "brand" ? (
            <Button size="sm" variant="secondary">
              View run
            </Button>
          ) : undefined
        }
      >
        {reading.text}
      </Banner>
    </div>
  )
}
