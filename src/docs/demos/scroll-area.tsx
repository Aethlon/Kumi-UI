import { ScrollArea } from "@/components/ui/scroll-area"

const RELAYS = Array.from({ length: 12 }, (_, index) => ({
  id: `RELAY-${String(index + 1).padStart(3, "0")}`,
  uptime: `${98 - index}%`,
}))

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-48 w-full max-w-sm rounded-xl bg-muted/30">
      <div className="grid gap-2 p-4">
        {RELAYS.map((relay) => (
          <div
            key={relay.id}
            className="flex items-center justify-between font-dotmatrix text-xs text-muted-foreground"
          >
            <span>{relay.id}</span>
            <span>{relay.uptime}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
