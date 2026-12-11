import {
  FlagIcon as Flag,
  InfoIcon as Info,
  ListNumbersIcon as ListNumbers,
  MinusIcon as Minus,
  SparkleIcon as Sparkle,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  keyFindingSeverityVariants,
  keyFindingsVariants,
  type KeyFindingsVariantProps,
} from "./key-findings.variants"
import type { KeyFindingSeverity, KeyFindingsProps } from "./key-findings.types"

const SEVERITY_CONFIG: Record<
  KeyFindingSeverity,
  { label: string; iconClassName: string; Icon: typeof WarningCircle }
> = {
  critical: { label: "Critical", iconClassName: "text-rx-rose", Icon: WarningCircle },
  high: { label: "High", iconClassName: "text-rx-orange", Icon: Flag },
  medium: { label: "Medium", iconClassName: "text-rx-amber", Icon: Info },
  low: { label: "Low", iconClassName: "text-rx-sky", Icon: Minus },
  info: { label: "Info", iconClassName: "text-muted-foreground", Icon: Sparkle },
}

function KeyFindings({
  className,
  variant,
  size,
  findings,
  heading = "Key findings",
  description,
  emptyMessage = "No findings to show.",
  ...props
}: KeyFindingsProps & KeyFindingsVariantProps) {
  return (
    <div
      data-slot="key-findings"
      className={cn(keyFindingsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-foreground"
        >
          <ListNumbers size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground">{heading}</h3>
          {description ? (
            <p className="mt-0.5 text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums"
          aria-label={`${findings.length} findings`}
        >
          {findings.length} findings
        </Badge>
      </div>

      {findings.length === 0 ? (
        <div
          data-slot="key-findings-empty"
          className="mt-4 flex items-center gap-2 rounded-lg border border-dashed border-border/35 px-3 py-4 text-sm font-normal text-muted-foreground"
        >
          <Info size={16} weight="light" aria-hidden className="shrink-0" />
          {emptyMessage}
        </div>
      ) : (
        <ol className="mt-2 flex flex-col divide-y divide-border/35 motion-safe:s02-list-in">
          {findings.map((finding, index) => {
            const config = SEVERITY_CONFIG[finding.severity]
            const SeverityIcon = config.Icon
            return (
              <li
                key={finding.id}
                data-slot="key-finding"
                data-severity={finding.severity}
                className="flex min-w-0 gap-3 py-3 first:pt-3 last:pb-0"
              >
                <span
                  aria-hidden
                  className="w-6 shrink-0 pt-0.5 text-right font-dotmatrix text-xs text-muted-foreground tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <SeverityIcon
                  size={16}
                  weight="light"
                  aria-hidden
                  className={cn("mt-0.5 shrink-0", config.iconClassName)}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-normal break-words text-foreground">
                      {finding.title}
                    </span>
                    <Badge
                      variant="secondary"
                      className={keyFindingSeverityVariants({ severity: finding.severity })}
                    >
                      {config.label}
                    </Badge>
                  </div>
                  {finding.detail ? (
                    <p className="mt-0.5 text-sm font-normal break-words text-muted-foreground">
                      {finding.detail}
                    </p>
                  ) : null}
                  {finding.source || finding.score !== undefined ? (
                    <p className="mt-1 flex flex-wrap gap-x-3 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
                      {finding.source ? <span className="uppercase">{finding.source}</span> : null}
                      {finding.score !== undefined ? <span>score {finding.score}</span> : null}
                    </p>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { KeyFindings }
