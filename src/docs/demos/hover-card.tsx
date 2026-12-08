import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" />}>
        @kumi
      </HoverCardTrigger>
      <HoverCardContent className="w-64">
        <p className="text-sm font-normal text-foreground">Kumi</p>
        <p className="mt-1 font-normal text-sm text-muted-foreground">
          Agentic infrastructure for the grid. 12 relays, 4 regions, one
          accent hue.
        </p>
        <p className="mt-3 font-dotmatrix text-xs text-muted-foreground">
          JOINED / 2026-01-12
        </p>
      </HoverCardContent>
    </HoverCard>
  )
}
