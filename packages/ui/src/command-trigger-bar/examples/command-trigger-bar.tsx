import * as React from "react"

import { CommandTriggerBar } from "@kumi/ui/command-trigger-bar"

export default function CommandTriggerBarDemo() {
  const [count, setCount] = React.useState(0)
  return (
    <div className="flex w-full flex-col gap-3">
      <CommandTriggerBar badge="beta" onOpen={() => setCount((value) => value + 1)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        OPENED / {count}×
      </p>
    </div>
  )
}
