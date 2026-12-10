import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ConversationSkeleton } from "@kumi/ui/conversation-skeleton"

export function ConversationSkeletonExample() {
  const [loaded, setLoaded] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      {loaded ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
          <p className="max-w-[80%] rounded-2xl bg-muted/60 px-3.5 py-2.5 text-sm font-normal text-foreground">
            The thread is loaded and ready.
          </p>
          <p className="ml-auto max-w-[80%] rounded-2xl bg-muted/60 px-3.5 py-2.5 text-sm font-normal text-foreground">
            All set on my side.
          </p>
        </div>
      ) : (
        <ConversationSkeleton messages={3} />
      )}
      <Button size="sm" variant="secondary" className="w-fit" onClick={() => setLoaded((value) => !value)}>
        {loaded ? "Show skeleton thread" : "Show loaded thread"}
      </Button>
    </div>
  )
}

export default ConversationSkeletonExample
