import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  Loader2Icon as CircleNotch,
  RocketIcon as Rocket,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { deployCardVariants, type DeployCardVariantProps } from "./deploy-card.variants"
import type { DeployCardProps, DeployStatus } from "./deploy-card.types"

const STATUS_WORD: Record<DeployStatus, string> = {
  pending: "Pending",
  deploying: "Deploying",
  live: "Live",
  failed: "Failed",
  "rolling-back": "Rolling back",
  "rolled-back": "Rolled back",
}

const STATUS_BADGE_CLASS: Record<DeployStatus, string> = {
  pending: "",
  deploying: "bg-rx-sky/10 text-rx-sky",
  live: "bg-rx-emerald/10 text-rx-emerald",
  failed: "bg-rx-rose/10 text-rx-rose",
  "rolling-back": "bg-rx-amber/10 text-rx-amber",
  "rolled-back": "",
}

/** Keeps an element mounted until its exit tween finishes. */
function usePresence(open: boolean, duration = 200) {
  const [mounted, setMounted] = React.useState(open)
  React.useEffect(() => {
    if (open) {
      setMounted(true)
      return
    }
    if (!mounted) return
    const timer = setTimeout(() => setMounted(false), duration)
    return () => clearTimeout(timer)
  }, [open, mounted, duration])
  return mounted
}

function DeployCard({
  className,
  variant = "default",
  size = "md",
  title = "Deploy",
  environment,
  target,
  version,
  region,
  status,
  progress,
  deployedAt,
  onRollback,
  rollbackLabel = "Roll back",
  disabled = false,
  children,
  ...props
}: DeployCardProps & DeployCardVariantProps) {
  const [confirming, setConfirming] = React.useState(false)
  const [rollingBack, setRollingBack] = React.useState(false)
  const confirmMounted = usePresence(confirming)

  const effectiveStatus: DeployStatus =
    rollingBack && status === "live" ? "rolling-back" : status
  const clampedProgress = Math.min(100, Math.max(0, progress ?? 0))
  const canRollback = status === "live" && onRollback !== undefined && !disabled && !rollingBack

  function confirmRollback() {
    setConfirming(false)
    setRollingBack(true)
    onRollback?.()
  }

  function cancelRollback() {
    setConfirming(false)
  }

  const meta = [version, region, deployedAt].filter(
    (value): value is string => Boolean(value),
  )

  return (
    <div
      data-slot="deploy-card"
      data-status={effectiveStatus}
      data-confirming={confirming || undefined}
      aria-busy={effectiveStatus === "deploying" || effectiveStatus === "rolling-back" || undefined}
      className={cn(deployCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground"
          >
            <Rocket size={16} weight="light" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm text-foreground">{title}</span>
            {target ? <span className="truncate text-xs text-muted-foreground">{target}</span> : null}
          </span>
        </div>
        <span className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          <Badge variant="outline" className="font-dotmatrix text-[0.65rem]">
            {environment}
          </Badge>
          <Badge
            variant="outline"
            data-status={effectiveStatus}
            className={cn(
              "font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              STATUS_BADGE_CLASS[effectiveStatus],
            )}
          >
            {STATUS_WORD[effectiveStatus]}
          </Badge>
        </span>
      </div>

      {meta.length > 0 ? (
        <p aria-live="polite" className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
          {meta.map((value, index) => (
            <span key={`${value}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden>·</span> : null}
              <span className="font-dotmatrix tabular-nums">{value}</span>
            </span>
          ))}
        </p>
      ) : null}

      {effectiveStatus === "deploying" ? (
        <div
          role="progressbar"
          aria-label={`${title} deploy progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(clampedProgress)}
          data-progress={Math.round(clampedProgress)}
          className="h-1 w-full overflow-hidden rounded-full bg-muted"
        >
          <span
            aria-hidden
            className="block h-full bg-rx-sky transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${clampedProgress}%` }}
          />
        </div>
      ) : null}

      {canRollback && !confirming ? (
        <div className="flex">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setConfirming(true)}
            className="min-h-11 shrink-0 gap-1.5 active:scale-[0.98] sm:min-h-7"
          >
            <ArrowCounterClockwise size={14} weight="light" aria-hidden="true" data-icon="inline-start" />
            {rollbackLabel}
          </Button>
        </div>
      ) : null}

      {confirmMounted ? (
        <div
          data-slot="deploy-card-confirm"
          data-open={confirming ? "true" : "false"}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            confirming ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              role="group"
              aria-label="Confirm rollback"
              aria-hidden={confirming ? undefined : true}
              className="flex flex-col gap-2 rounded-lg border border-border/35 bg-muted/40 p-3 motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              <p className="text-sm text-foreground">
                Roll back {title} in {environment}?
              </p>
              <p className="text-xs text-muted-foreground">
                Traffic returns to the previous release. This cannot be undone from here.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={confirmRollback}
                  disabled={!confirming}
                  className="min-h-11 shrink-0 active:scale-[0.98] sm:min-h-7"
                >
                  Confirm rollback
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={cancelRollback}
                  disabled={!confirming}
                  className="min-h-11 shrink-0 active:scale-[0.98] sm:min-h-7"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {effectiveStatus === "rolling-back" ? (
        <p
          aria-live="polite"
          className="flex items-center gap-2 text-sm text-muted-foreground motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
        >
          <CircleNotch
            size={16}
            weight="light"
            aria-hidden="true"
            className="shrink-0 animate-spin motion-reduce:animate-none"
          />
          Rolling back to the previous release…
        </p>
      ) : null}

      {children}
    </div>
  )
}

export { DeployCard }
