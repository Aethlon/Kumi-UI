import { TiltCard } from "@/components/ui/tilt-card"

export default function TiltCardDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <TiltCard maxTilt={6} className="w-full max-w-sm rounded-2xl">
        <div className="flex flex-col gap-3 rounded-2xl bg-background p-5 text-left shadow-[var(--shadow-modal)]">
          <p className="font-dotmatrix text-[0.65rem] tracking-widest text-brand">
            RELAY-07 · LIVE
          </p>
          <p className="text-xl font-semibold tracking-tight text-foreground">
            North gate relay
          </p>
          <p className="font-dotmatrix text-3xl text-foreground">99.98%</p>
          <p className="text-sm font-normal text-muted-foreground">
            Uptime over the last 24 hours, with zero failed handoffs across
            the grid.
          </p>
          <p className="font-dotmatrix text-xs text-muted-foreground">
            61 RUNS · 0 FAILED · P95 240MS
          </p>
        </div>
      </TiltCard>
      <p className="text-sm font-normal text-muted-foreground">
        Move the pointer over the card — it tilts toward you and settles back
        on leave.
      </p>
    </div>
  )
}
