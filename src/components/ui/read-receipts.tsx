import { Check, Checks } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

type ReadReceiptStatus = "sent" | "delivered" | "seen"

function ReadReceipts({
  status,
  time,
  className,
}: {
  status: ReadReceiptStatus
  time?: string
  className?: string
}) {
  return (
    <span
      data-slot="read-receipts"
      data-status={status}
      role="status"
      aria-label={`Message ${status}`}
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      {time ? (
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {time}
        </span>
      ) : null}
      <span aria-hidden className="inline-flex shrink-0 items-center">
        {status === "sent" ? (
          <Check size={14} weight="light" className="text-muted-foreground" />
        ) : (
          <Checks
            size={14}
            weight="light"
            className={
              status === "seen" ? "text-brand" : "text-muted-foreground"
            }
          />
        )}
      </span>
    </span>
  )
}

export { ReadReceipts }
export type { ReadReceiptStatus }
