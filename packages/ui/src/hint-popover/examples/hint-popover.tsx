"use client"

import * as React from "react"

import { HintPopover } from "@kumi/ui/hint-popover"

export function HintPopoverExample() {
  const [note, setNote] = React.useState("No hint action yet.")

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <p className="text-sm font-normal text-foreground">Command palette</p>
        <HintPopover
          variant="tinted"
          title="Keyboard first"
          description="Press ⌘K anywhere to jump between runs, agents and settings."
          actionLabel="Got it"
          triggerLabel="Show palette hint"
          dismissLabel="Dismiss palette hint"
          onAction={() => setNote("Hint acknowledged — palette shortcut noted.")}
        />
      </div>
      <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
    </div>
  )
}

export default HintPopoverExample
