import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

const EVENTS = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  text: `Event ${index + 1} — telemetry frame received from RELAY-${String(index + 1).padStart(3, "0")}.`,
}))

export default function MessageScrollerDemo() {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="h-64 rounded-xl bg-muted/20">
        <MessageScrollerViewport>
          <MessageScrollerContent className="gap-2 p-4">
            {EVENTS.map((event) => (
              <MessageScrollerItem key={event.id}>
                <div className="rounded-lg bg-card p-3 text-sm font-normal text-muted-foreground shadow-[var(--shadow-surface)]">
                  {event.text}
                </div>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}
