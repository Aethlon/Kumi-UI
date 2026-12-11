import * as React from "react"
import { ArrowClockwiseIcon as ArrowClockwise } from "@kumi/icons"

import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

type SandboxStatusValue = "running" | "paused" | "error"

/* A value that remounts on change so the short eased entrance replays:
   numbers roll, they never snap to the next reading. */
function RollValue({ value }: { value: string | number }) {
  return (
    <span
      key={String(value)}
      data-motion="roll"
      className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
    >
      {value}
    </span>
  )
}

function MeterRow({ label, value }: { label: string; value: number }) {
  const clamped = Math.min(100, Math.max(0, value))
  const rounded = Math.round(clamped)

  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-normal text-muted-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          <RollValue value={`${rounded}%`} />
        </span>
      </div>
      <Progress
        value={clamped}
        data-tone={clamped >= 85 ? "rose" : clamped >= 65 ? "amber" : "brand"}
        aria-label={`${label} usage`}
        className={cn(
          "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
          clamped >= 85
            ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
            : clamped >= 65
              ? "[&_[data-slot=progress-indicator]]:bg-rx-amber"
              : "[&_[data-slot=progress-indicator]]:bg-brand",
        )}
      />
    </div>
  )
}

function SandboxStatus({
  name,
  status = "running",
  cpu,
  memory,
  disk,
  uptime,
  onRestart,
  className,
}: {
  name: string
  status?: SandboxStatusValue
  cpu: number
  memory: number
  disk: number
  uptime?: string
  onRestart?: () => void
  className?: string
}) {
  const [restarting, setRestarting] = React.useState(false)
  const [restarted, setRestarted] = React.useState(false)

  React.useEffect(() => {
    if (!restarting) return
    const timer = window.setTimeout(() => {
      setRestarting(false)
      setRestarted(true)
    }, 900)
    return () => window.clearTimeout(timer)
  }, [restarting])

  const effectiveStatus: Status = restarting || restarted ? "running" : status

  function restart() {
    if (restarting) return
    setRestarted(false)
    setRestarting(true)
    onRestart?.()
  }

  return (
    <div
      data-slot="sandbox-status"
      data-status={effectiveStatus}
      data-restarting={restarting || undefined}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] transition-[box-shadow,background-color] duration-200 ease-[var(--ease-snappy)] data-[restarting]:shadow-[var(--shadow-modal)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {name}
        </p>
        <span
          key={effectiveStatus}
          data-motion="status"
          className="inline-flex shrink-0 [animation:s02-item-in_200ms_var(--ease-snappy)]"
        >
          <StatusIndicator status={effectiveStatus} />
        </span>
      </div>

      <div className="s02-list-in grid gap-3">
        <MeterRow label="CPU" value={cpu} />
        <MeterRow label="Memory" value={memory} />
        <MeterRow label="Disk" value={disk} />
      </div>

      <div className="flex items-center justify-between gap-3">
        {uptime ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">
            UPTIME {uptime}
          </span>
        ) : (
          <span aria-hidden />
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={restart}
          disabled={restarting}
          className="min-h-11 active:scale-[0.98] motion-reduce:transition-none sm:min-h-7"
        >
          <span
            aria-hidden
            className={cn(
              "inline-flex transition-transform duration-200 ease-[var(--ease-snappy)]",
              restarting && "animate-spin",
            )}
          >
            <ArrowClockwise size={16} weight="light" />
          </span>
          <span key={restarting ? "restarting" : "restart"} className="[animation:s02-item-in_200ms_var(--ease-snappy)]">
            {restarting ? "Restarting" : "Restart"}
          </span>
        </Button>
      </div>
    </div>
  )
}

export { SandboxStatus }
export type { SandboxStatusValue }
