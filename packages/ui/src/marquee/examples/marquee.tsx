import { Marquee } from "@kumi/ui/marquee"

const RELAYS = [
  <span key="a" className="font-dotmatrix text-xs text-foreground">
    RELAY-07 LIVE
  </span>,
  <span key="b" className="font-dotmatrix text-xs text-muted-foreground">
    128 RUNS TODAY
  </span>,
  <span key="c" className="font-dotmatrix text-xs text-foreground">
    EU-WEST-1 HEALTHY
  </span>,
  <span key="d" className="font-dotmatrix text-xs text-muted-foreground">
    P95 840MS
  </span>,
]

const SHIPPED = [
  <span key="a" className="font-dotmatrix text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
    shipped · 4k60
  </span>,
  <span key="b" className="font-dotmatrix text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
    verified in browser
  </span>,
  <span key="c" className="font-dotmatrix text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
    zero layout shift
  </span>,
]

export default function MarqueeDemo() {
  return (
    <div className="grid w-full min-w-0 max-w-xl gap-3">
      <Marquee items={RELAYS} speed={26} />
      <Marquee
        items={SHIPPED}
        direction="right"
        speed={34}
        className="border-y border-border/35 py-2"
      />
    </div>
  )
}
