import * as React from "react"

import { Button } from "@kumi/ui/button"
import { UnreadDivider } from "@kumi/ui/unread-divider"

export default function UnreadDividerExample() {
  const [count, setCount] = React.useState(3)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Unread divider options">
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setCount((c) => c + 1)}>
          Add message
        </Button>
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setCount(1)}>
          One unread
        </Button>
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setCount(0)}>
          Clear
        </Button>
      </div>
      <UnreadDivider count={count} onMarkRead={() => setCount(0)} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {count === 0 ? "All caught up" : `${count} unread below`}
      </p>
    </div>
  )
}
