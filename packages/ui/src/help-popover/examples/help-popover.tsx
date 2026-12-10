"use client"

import * as React from "react"

import { HelpPopover } from "@kumi/ui/help-popover"

export function HelpPopoverExample() {
  const [note, setNote] = React.useState("No guide opened yet.")

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <p className="text-sm font-normal text-foreground">Run settings</p>
        <HelpPopover
          variant="tinted"
          title="Need a hand?"
          description="Start with the nearest guide, or reach the support lane."
          triggerLabel="Help for run settings"
          dismissLabel="Dismiss help"
          links={[
            {
              label: "Keyboard shortcuts",
              onSelect: () => setNote("Opened: Keyboard shortcuts"),
            },
            {
              label: "Run lifecycle guide",
              onSelect: () => setNote("Opened: Run lifecycle guide"),
            },
            {
              label: "Approval policies",
              onSelect: () => setNote("Opened: Approval policies"),
            },
          ]}
          actionLabel="Contact support"
          onAction={() => setNote("Support lane notified.")}
        />
      </div>
      <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">{note}</p>
    </div>
  )
}

export default HelpPopoverExample
