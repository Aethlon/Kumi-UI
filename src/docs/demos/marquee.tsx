import { Marquee } from "@/components/ui/marquee"

export default function MarqueeDemo() {
  return (
    <div className="w-full max-w-xl">
      <Marquee
        items={[
          <span key="a" className="font-dotmatrix text-xs text-foreground">RELAY-07 LIVE</span>,
          <span key="b" className="font-dotmatrix text-xs text-muted-foreground">128 RUNS TODAY</span>,
          <span key="c" className="font-dotmatrix text-xs text-foreground">EU-WEST-1 HEALTHY</span>,
          <span key="d" className="font-dotmatrix text-xs text-muted-foreground">P95 840MS</span>,
        ]}
      />
    </div>
  )
}
