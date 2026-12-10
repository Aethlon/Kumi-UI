import { CountUp } from "@kumi/ui/count-up"

export default function CountUpDemo() {
  return (
    <div className="grid w-full min-w-0 max-w-md gap-3">
      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
        <span className="text-xs font-normal text-muted-foreground">runs today</span>
        <span className="shrink-0 font-dotmatrix text-2xl text-foreground">
          <CountUp value={128} loop />
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
        <span className="text-xs font-normal text-muted-foreground">p95 latency</span>
        <span className="shrink-0 font-dotmatrix text-2xl text-foreground">
          <CountUp value={840} suffix="ms" loop loopDelayMs={2600} />
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-4 rounded-xl bg-card px-4 py-3 shadow-[var(--shadow-surface)]">
        <span className="text-xs font-normal text-muted-foreground">spend</span>
        <span className="shrink-0 font-dotmatrix text-2xl text-foreground">
          <CountUp value={18420.5} decimals={1} prefix="$" loop loopDelayMs={3000} />
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Hover or focus a value to hold its loop; reduced motion shows the final
        number in place.
      </p>
    </div>
  )
}
