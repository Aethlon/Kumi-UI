import { ArrowClockwiseIcon as ArrowClockwise } from "@kumi/icons"

import { Button } from "../button/button"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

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
      data-status={status}
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-normal text-foreground">{name}</p>
        <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {[detail, latencyMs !== undefined ? `${latencyMs}MS` : undefined]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <StatusIndicator status={status} />
      {onReconnect ? (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onReconnect}
          aria-label="Reconnect"
          className="max-sm:min-h-11 max-sm:min-w-11"
        >
          <ArrowClockwise size={16} weight="light" />
        </Button>
      ) : null}
    </div>
  )
}

export { ConnectionStatusCard }
