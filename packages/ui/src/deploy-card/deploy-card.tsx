import * as React from "react"
import { ArrowCounterClockwise, CircleNotch, Rocket } from "@phosphor-icons/react"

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
            className={cn("font-dotmatrix text-[0.65rem]", STATUS_BADGE_CLASS[effectiveStatus])}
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
            className="shrink-0 gap-1.5"
          >
            <ArrowCounterClockwise size={14} weight="light" aria-hidden="true" data-icon="inline-start" />
            {rollbackLabel}
          </Button>
        </div>
      ) : null}

      {confirming ? (
        <div
          role="group"
          aria-label="Confirm rollback"
          className="flex flex-col gap-2 rounded-lg border border-border/35 bg-muted/40 p-3"
        >
          <p className="text-sm text-foreground">
            Roll back {title} in {environment}?
          </p>
          <p className="text-xs text-muted-foreground">
            Traffic returns to the previous release. This cannot be undone from here.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" onClick={confirmRollback} className="shrink-0">
              Confirm rollback
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={cancelRollback} className="shrink-0">
              Cancel
            </Button>
          </div>
        </div>
      ) : null}

      {effectiveStatus === "rolling-back" ? (
        <p aria-live="polite" className="flex items-center gap-2 text-sm text-muted-foreground">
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
