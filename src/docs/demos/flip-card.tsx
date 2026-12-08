import { FlipCard } from "@/components/ui/flip-card"

export default function FlipCardDemo() {
  return (
    <FlipCard
      front={
        <>
          <p className="text-lg font-semibold tracking-tight text-foreground">Relay-07</p>
          <p className="text-sm font-normal text-muted-foreground">
            Hover or tap to inspect the healthy path.
          </p>
        </>
      }
      back={
        <>
          <p className="font-dotmatrix text-xs text-brand">99.98% UPTIME</p>
          <p className="text-sm font-normal text-muted-foreground">
            61 runs in the last hour, zero failed handoffs.
          </p>
        </>
      }
    />
  )
}
