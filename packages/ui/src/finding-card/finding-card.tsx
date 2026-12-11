import {
  ArrowUpRightIcon as ArrowUpRight,
  CheckIcon as Check,
  InfoIcon as Info,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { findingCardVariants, type FindingCardVariantProps } from "./finding-card.variants"
import type { FindingCardProps, FindingSeverity } from "./finding-card.types"

const SEVERITY: Record<
  FindingSeverity,
  { label: string; bar: string; badgeText: string; iconText: string }
> = {
  info: {
    label: "Info",
    bar: "shadow-[inset_3px_0_0_var(--rx-sky)]",
    badgeText: "text-rx-sky",
    iconText: "text-rx-sky",
  },
  warning: {
    label: "Warning",
    bar: "shadow-[inset_3px_0_0_var(--rx-amber)]",
    badgeText: "text-rx-amber",
    iconText: "text-rx-amber",
  },
  critical: {
    label: "Critical",
    bar: "shadow-[inset_3px_0_0_var(--rx-rose)]",
    badgeText: "text-rx-rose",
    iconText: "text-rx-rose",
  },
}

function FindingCard({
  title,
  description,
  severity = "info",
  time,
  source,
  evidenceHref,
  evidenceLabel = "View evidence",
  onEvidenceClick,
  acknowledged = false,
  onAcknowledge,
  variant,
  density,
  className,
  children,
  ...props
}: FindingCardProps & FindingCardVariantProps) {
  const meta = SEVERITY[severity]
  const SeverityIcon = severity === "info" ? Info : Warning

  return (
    <article
      data-slot="finding-card"
      data-severity={severity}
      data-acknowledged={acknowledged || undefined}
      className={cn(findingCardVariants({ variant, density }), meta.bar, className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className={cn("mt-0.5 inline-flex shrink-0 items-center", meta.iconText)}
        >
          <SeverityIcon size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm leading-snug font-normal text-foreground">{title}</h3>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed font-normal text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 border-border/35 font-dotmatrix text-[0.62rem] tracking-wide uppercase",
            meta.badgeText,
          )}
        >
          {meta.label}
        </Badge>
      </div>

      {children}

      {(evidenceHref || onEvidenceClick || time || source || onAcknowledge) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2">
          {evidenceHref ? (
            <a
              href={evidenceHref}
              onClick={onEvidenceClick}
              className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-xs font-normal text-brand transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:underline hover:underline-offset-2 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
            >
              {evidenceLabel}
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </a>
          ) : onEvidenceClick ? (
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={onEvidenceClick}
              className="min-h-11 text-brand hover:text-brand"
            >
              {evidenceLabel}
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </Button>
          ) : null}
          {(time || source) && (
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {[source, time].filter(Boolean).join(" · ")}
            </p>
          )}
          {onAcknowledge ? (
            <Button
              type="button"
              size="xs"
              variant={acknowledged ? "secondary" : "outline"}
              aria-pressed={acknowledged}
              onClick={onAcknowledge}
              className="ml-auto min-h-11"
            >
              {acknowledged ? (
                <>
                  <Check size={12} weight="light" aria-hidden className="s02-check-pop" />
                  Acknowledged
                </>
              ) : (
                "Acknowledge"
              )}
            </Button>
          ) : null}
        </div>
      )}
    </article>
  )
}

export { FindingCard }
