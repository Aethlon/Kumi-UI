import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MessageSkeleton } from "@kumi/ui/message-skeleton"

export function MessageSkeletonExample() {
  const [loaded, setLoaded] = React.useState(false)
  const [lines, setLines] = React.useState(2)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      {loaded ? (
        <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
          <p className="text-sm font-normal text-foreground">The diff is ready for review.</p>
        </div>
      ) : (
        <MessageSkeleton lines={lines} />
      )}
      <div className="flex flex-wrap items-center gap-1.5">
        <Button size="sm" variant="secondary" onClick={() => setLoaded((value) => !value)}>
          {loaded ? "Show skeleton" : "Show loaded message"}
        </Button>
        {[1, 2, 3].map((count) => (
          <Button
            key={count}
            size="sm"
            variant={lines === count ? "secondary" : "ghost"}
            aria-pressed={lines === count}
            onClick={() => setLines(count)}
          >
            {count} {count === 1 ? "line" : "lines"}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default MessageSkeletonExample
