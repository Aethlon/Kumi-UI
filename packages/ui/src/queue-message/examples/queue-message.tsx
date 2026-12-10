import * as React from "react"

import { QueueMessage } from "@kumi/ui/queue-message"

export function QueueMessageExample() {
  const [sent, setSent] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <QueueMessage
        defaultQueue={["First follow-up to the thread"]}
        maxItems={5}
        onSendAll={(items) => setSent(items)}
      />
      {sent.length > 0 ? (
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          sent={sent.join(" · ")}
        </p>
      ) : null}
    </div>
  )
}

export default QueueMessageExample
