import * as React from "react"

import { CountUp } from "@kumi/ui/count-up"

/* Living preview: each value loops its count on its own calm cadence. Hover
   or focus pauses that value's loop (handled inside CountUp); the first
   pointer/keyboard interaction with the demo hands over permanently and the
   values settle on their final numbers. Under prefers-reduced-motion
   CountUp renders the final value immediately and nothing loops. */
export default function CountUpDemo() {
  const [engaged, setEngaged] = React.useState(false)
  const handOver = () => setEngaged(true)

  return (
    <div
      data-autoplay={engaged ? "handed-over" : "on"}
      onPointerDown={handOver}
      onKeyDown={(event) => {
        if (event.key !== "Tab") handOver()
      }}
      className="grid w-full min-w-0 max-w-md gap-3"
    >
      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
        <span className="text-xs font-normal text-muted-foreground">runs today</span>
        <span className="shrink-0 font-dotmatrix text-2xl text-foreground">
          <CountUp value={128} loop={!engaged} />
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
        <span className="text-xs font-normal text-muted-foreground">p95 latency</span>
        <span className="shrink-0 font-dotmatrix text-2xl text-foreground">
          <CountUp value={840} suffix="ms" loop={!engaged} loopDelayMs={2600} />
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
        <span className="text-xs font-normal text-muted-foreground">spend</span>
        <span className="shrink-0 font-dotmatrix text-2xl text-foreground">
          <CountUp value={18420.5} decimals={1} prefix="$" loop={!engaged} loopDelayMs={3000} />
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Hover or focus a value to hold its loop; click anywhere in the demo to
        stop it for good. Reduced motion shows the final number in place.
      </p>
    </div>
  )
}
