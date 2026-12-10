import { useState } from "react"

import { WarningFrame } from "@kumi/ui/warning-frame"

export default function WarningFrameDemo() {
  const [acknowledged, setAcknowledged] = useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <WarningFrame
        label={acknowledged ? "Acknowledged" : "Attention needed"}
        onAction={() => setAcknowledged((value) => !value)}
        actionLabel={acknowledged ? "Undo acknowledgement" : "Acknowledge"}
      >
        The relay certificate expires in 3 days. Renew it before Friday so scheduled runs keep
        signing without interruption.
      </WarningFrame>
      <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {acknowledged ? "State acknowledged" : "State pending"}
      </span>
    </div>
  )
}
