import * as React from "react"

import { HandoffPanel, type HandoffState } from "@kumi/ui/handoff-panel"

export default function HandoffPanelDemo() {
  const [state, setState] = React.useState<HandoffState>("pending")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <HandoffPanel
        fromName="Atlas"
        fromRole="planner"
        toName="Scout"
        toRole="executor"
        summary="Plan for the checkout refactor is ready. Three files are already migrated; the payment step still needs a closer look before deploy."
        meta="#H-221 · 09:41"
        state={state}
        onAccept={() => setState("accepted")}
        onDecline={() => setState("declined")}
      />
      <button
        type="button"
        onClick={() => setState("pending")}
        className="w-fit text-xs font-normal text-muted-foreground underline-offset-4 outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Reset demo
      </button>
    </div>
  )
}
