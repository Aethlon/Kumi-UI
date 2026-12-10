import * as React from "react"

import { NewMessagesDivider } from "@kumi/ui/new-messages-divider"

export function NewMessagesDividerExample() {
  const [count, setCount] = React.useState(2)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-sm font-normal text-muted-foreground">Priya: Backfill finished in EU.</p>
      <NewMessagesDivider count={count} />
      <p className="text-sm font-normal text-foreground">Marcus: US runs tonight, same window.</p>
      <p className="text-sm font-normal text-muted-foreground">Agent: Staging resets at 03:00 UTC.</p>

      <button
        type="button"
        onClick={() => setCount((value) => (value >= 4 ? 0 : value + 1))}
        className="w-fit rounded-lg border border-border/35 bg-card px-3 py-2 text-xs font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
      >
        {count === 0 ? "Reset unread count" : "Simulate unread message"}
      </button>
    </div>
  )
}

export default NewMessagesDividerExample
