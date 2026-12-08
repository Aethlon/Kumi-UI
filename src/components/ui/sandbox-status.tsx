import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { StatusIndicator, type Status } from "@/components/ui/status-indicator"
import { cn } from "@/lib/utils"

type SandboxStatusValue = "running" | "paused" | "error"

function MeterRow({ label, value }: { label: string; value: number }) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-normal text-muted-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {Math.round(clamped)}%
        </span>
      </div>
      <Progress value={clamped} aria-label={`${label} usage`} />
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

  const effectiveStatus: Status =
    restarting || restarted ? "running" : status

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
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {name}
        </p>
        <StatusIndicator status={effectiveStatus} />
      </div>

      <div className="grid gap-3">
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
        >
          <span
            aria-hidden
            className={cn("inline-flex", restarting && "animate-spin")}
          >
            <ArrowClockwise size={16} weight="light" />
          </span>
          {restarting ? "Restarting" : "Restart"}
        </Button>
      </div>
    </div>
  )
}

export { SandboxStatus }
export type { SandboxStatusValue }
