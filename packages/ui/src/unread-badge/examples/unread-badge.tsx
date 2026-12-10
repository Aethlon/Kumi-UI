import * as React from "react"

import { UnreadBadge } from "@kumi/ui/unread-badge"

export default function UnreadBadgeExample() {
  const [count, setCount] = React.useState(3)
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2">
        <span className="text-sm font-normal text-foreground">Inbox</span>
        <UnreadBadge count={count} />
        <UnreadBadge dot tone="destructive" />
        <UnreadBadge count={120} tone="muted" />
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setCount((n) => Math.max(0, n - 1))}
          className="rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none">-1</button>
        <button type="button" onClick={() => setCount(0)}
          className="rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none">Clear</button>
        <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">count: {String(count).padStart(2, "0")}</span>
      </div>
    </div>
  )
}
