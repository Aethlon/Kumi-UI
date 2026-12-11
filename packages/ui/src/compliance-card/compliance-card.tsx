import type { HTMLAttributes } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { CheckIcon as Check, ShieldCheckIcon as ShieldCheck } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

// oxlint-disable-next-line react/only-export-components -- the cva map is part of the public contract; the variants module re-exports it from here.
export const complianceCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ComplianceCardVariantProps = VariantProps<typeof complianceCardVariants>

export type ComplianceStatus = "compliant" | "partial" | "non-compliant" | "pending"

export interface ComplianceCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string
  framework?: string
  status: ComplianceStatus
  progress: number
  evidenceCount?: number
  nextReview?: string
  acknowledged?: boolean
  onAcknowledge?: () => void
  acknowledgeLabel?: string
}

const STATUS_META: Record<ComplianceStatus, { label: string; badge: string; fill: string }> = {
  compliant: {
    label: "Compliant",
    badge: "border-border/35 bg-muted/50 text-rx-emerald",
    fill: "bg-rx-emerald",
  },
  partial: {
    label: "Partial",
    badge: "border-border/35 bg-muted/50 text-rx-amber",
    fill: "bg-rx-amber",
  },
  "non-compliant": {
    label: "Non-compliant",
    badge: "border-border/35 bg-muted/50 text-rx-rose",
    fill: "bg-rx-rose",
  },
  pending: {
    label: "Pending",
    badge: "border-border/35 bg-muted/50 text-muted-foreground",
    fill: "bg-muted-foreground/60",
  },
}

function ComplianceCard({
  title,
  framework,
  status,
  progress,
  evidenceCount,
  nextReview,
  acknowledged = false,
  onAcknowledge,
  acknowledgeLabel = "Mark reviewed",
  variant,
  size,
  className,
  ...props
}: ComplianceCardProps & ComplianceCardVariantProps) {
  const clamped = Math.min(100, Math.max(0, progress))
  const meta = STATUS_META[status]

  return (
    <div
      data-slot="compliance-card"
      data-status={status}
      data-acknowledged={acknowledged || undefined}
      className={cn(complianceCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
            <ShieldCheck size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            <span className="min-w-0">{title}</span>
          </p>
          {framework ? (
            <p className="mt-0.5 truncate font-dotmatrix text-xs tabular-nums text-muted-foreground">
              {framework}
            </p>
          ) : null}
        </div>
        <Badge key={meta.label} variant="outline" className={cn("s02-overlay-in shrink-0", meta.badge)}>
          {meta.label}
        </Badge>
      </div>

      <div className="grid gap-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-normal text-muted-foreground">Control progress</span>
          <span className="font-dotmatrix text-xs tabular-nums text-foreground">{Math.round(clamped)}%</span>
        </div>
        <ProgressPrimitive.Root
          role="meter"
          value={clamped}
          min={0}
          max={100}
          aria-label={`${title} progress`}
          aria-valuetext={`${title} ${Math.round(clamped)} percent complete, ${meta.label}`}
          className="w-full"
        >
          <ProgressTrack className="h-2">
            <ProgressIndicator className={cn("motion-reduce:transition-none [&>span]:hidden", meta.fill)} />
          </ProgressTrack>
        </ProgressPrimitive.Root>
      </div>

      {evidenceCount !== undefined || nextReview ? (
        <p className="flex flex-wrap gap-x-3 gap-y-1 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {evidenceCount !== undefined ? <span>Evidence {Math.max(0, Math.round(evidenceCount))}</span> : null}
          {nextReview ? <span>Review {nextReview}</span> : null}
        </p>
      ) : null}

      {onAcknowledge ? (
        acknowledged ? (
          <p aria-live="polite" className="s02-overlay-in flex min-h-11 items-center gap-1.5 border-t border-border/35 pt-3 text-xs font-normal text-muted-foreground">
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            Reviewed
          </p>
        ) : (
          <div className="flex justify-end border-t border-border/35 pt-3">
            <Button type="button" size="sm" variant="outline" onClick={onAcknowledge} aria-label={acknowledgeLabel} className="max-sm:min-h-11">
              {acknowledgeLabel}
            </Button>
          </div>
        )
      ) : null}
    </div>
  )
}

export { ComplianceCard }
