import * as React from "react"

import { SendLater } from "@kumi/ui/send-later"

export function SendLaterExample() {
  const [log, setLog] = React.useState("Nothing yet.")
  const tomorrowNine = new Date()
  tomorrowNine.setDate(tomorrowNine.getDate() + 1)
  tomorrowNine.setHours(9, 0, 0, 0)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SendLater
        message="Weekly digest — please review before it ships."
        scheduledFor={tomorrowNine}
        onUndo={() => setLog("Undone — message is back in the composer.")}
        onRestore={() => setLog("Restored to the send-later queue.")}
        onSendNow={() => setLog("Sent now instead of waiting.")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  )
}

export default SendLaterExample
