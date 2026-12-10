import * as React from "react"

import { Button } from "@kumi/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@kumi/ui/hover-card"

export default function HoverCardDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoverCard onOpenChange={setOpen}>
        <HoverCardTrigger render={<Button variant="link" />}>
          @kumi
        </HoverCardTrigger>
        <HoverCardContent>
          <p className="text-sm font-normal text-foreground">Kumi</p>
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            Agentic infrastructure for the grid. 12 relays, 4 regions, one
            accent hue.
          </p>
          <p className="mt-3 font-dotmatrix text-xs text-muted-foreground">
            JOINED / 2026-01-12
          </p>
          <a
            href="#docs/hover-card"
            className="mt-3 inline-flex h-8 items-center rounded-md border border-border/35 px-2.5 text-xs font-normal text-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Open profile
          </a>
        </HoverCardContent>
      </HoverCard>
      <span
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground uppercase"
      >
        {open ? "card open" : "card closed"}
      </span>
    </div>
  )
}
