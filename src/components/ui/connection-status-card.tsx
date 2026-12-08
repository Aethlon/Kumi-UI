import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { StatusIndicator, type Status } from "@/components/ui/status-indicator"
import { cn } from "@/lib/utils"

function ConnectionStatusCard({
  name,
  status = "online",
  latencyMs,
  detail,
  onReconnect,
  className,
}: {
  name: string
  status?: Status
  latencyMs?: number
  detail?: string
  onReconnect?: () => void
  className?: string
}) {
  return (
    <div
      data-slot="connection-status-card"
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-normal text-foreground">{name}</p>
        <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          {[detail, latencyMs !== undefined ? `${latencyMs}MS` : undefined]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <StatusIndicator status={status} />
      {onReconnect ? (
        <Button variant="ghost" size="icon-sm" onClick={onReconnect} aria-label="Reconnect">
          <ArrowClockwise size={16} weight="light" />
        </Button>
      ) : null}
    </div>
  )
}

export { ConnectionStatusCard }
