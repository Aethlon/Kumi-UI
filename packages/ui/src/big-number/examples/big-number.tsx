import * as React from "react"

import { BigNumber } from "@kumi/ui/big-number"

const READINGS = [
  { value: 128492, delta: 12.4, caption: "vs. previous 30 days" },
  { value: 104208, delta: -3.1, caption: "vs. previous 30 days" },
  { value: 86412, delta: 4.8, caption: "vs. previous 30 days" },
]

export default function BigNumberDemo() {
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
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <BigNumber
        label="Active sessions"
        value={reading.value}
        unit="users"
        delta={reading.delta}
        caption={reading.caption}
      />
      <button
        type="button"
        onClick={() => setIndex((current) => (current + 1) % READINGS.length)}
        className="inline-flex min-h-11 w-fit items-center rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
      >
        Switch reading
      </button>
    </div>
  )
}
