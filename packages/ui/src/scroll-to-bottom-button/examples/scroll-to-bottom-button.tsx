import * as React from "react"

import { ScrollToBottomButton } from "@kumi/ui/scroll-to-bottom-button"

export function ScrollToBottomButtonExample() {
  const [unread, setUnread] = React.useState(3)
  const [atBottom, setAtBottom] = React.useState(false)

  return (
    <div className="flex w-full max-w-xl flex-col items-end gap-4">
      <div className="flex w-full flex-col gap-2 rounded-2xl border border-border/35 bg-background/85 p-4">
        <p className="text-sm font-normal text-foreground">Priya: Backfill finished in EU.</p>
        <p className="text-sm font-normal text-muted-foreground">
          You are reading history — new messages are arriving below.
        </p>
        {atBottom ? (
          <p className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">AT BOTTOM · 0 UNREAD</p>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        {!atBottom && unread > 0 ? (
          <button
            type="button"
            onClick={() => setUnread((count) => count + 1)}
            className="rounded-lg border border-border/35 bg-card px-3 py-2 text-xs font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Simulate incoming message
          </button>
        ) : null}
        <ScrollToBottomButton
          visible={!atBottom}
          unreadCount={unread}
          onScrollToBottom={() => {
            setUnread(0)
            setAtBottom(true)
          }}
        />
      </div>
    </div>
  )
}

export default ScrollToBottomButtonExample
