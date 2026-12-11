import {
  ArrowUpRightIcon as ArrowUpRight,
  DownloadSimpleIcon as DownloadSimple,
  FileTextIcon as FileText,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { reportCardVariants, type ReportCardVariantProps } from "./report-card.variants"
import type { ReportCardProps, ReportKind, ReportStatus } from "./report-card.types"

const KIND_LABEL: Record<ReportKind, string> = {
  report: "Report",
  analysis: "Analysis",
  audit: "Audit",
  forecast: "Forecast",
}

const STATUS_BADGE: Record<ReportStatus, "default" | "secondary" | "outline"> = {
  ready: "default",
  processing: "secondary",
  draft: "outline",
}

const STATUS_LABEL: Record<ReportStatus, string> = {
  ready: "Ready",
  processing: "Processing",
  draft: "Draft",
}

/* Status tint lives on the badge (the indicator) only; the printed
   Ready / Processing / Draft word always carries the meaning. */
const STATUS_TINT: Record<ReportStatus, string> = {
  ready: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  processing: "border-rx-sky/30 bg-rx-sky/15 text-rx-sky",
  draft: "border-border/35 bg-muted/50 text-muted-foreground",
}

function ReportCard({
  title,
  description,
  kind = "report",
  status = "ready",
  meta = [],
  openLabel = "Open",
  downloadLabel = "Download",
  onOpen,
  onDownload,
  variant,
  className,
  ...props
}: ReportCardProps & ReportCardVariantProps) {
  const processing = status === "processing"

  return (
    <div
      data-slot="report-card"
      data-status={status}
      data-kind={kind}
      className={cn(
        reportCardVariants({ variant }),
        "motion-safe:animate-[s02-pop-in_220ms_var(--ease-smooth)_both] flex flex-col gap-3 p-4",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground"
        >
          <FileText size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="min-w-0 text-sm font-semibold break-words text-foreground">
              {title}
            </p>
            <Badge
              variant="outline"
              className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase"
            >
              {KIND_LABEL[kind]}
            </Badge>
            <Badge
              variant={STATUS_BADGE[status]}
              className={cn(
                "shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                STATUS_TINT[status],
              )}
            >
              {STATUS_LABEL[status]}
            </Badge>
          </div>
          {description ? (
            <p className="mt-1 text-sm font-normal break-words text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      {meta.length > 0 ? (
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {meta.map((segment, index) => (
            <span key={index}>
              {index > 0 ? <span aria-hidden> · </span> : null}
              {segment}
            </span>
          ))}
        </p>
      ) : null}

      {onOpen || onDownload ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {onOpen ? (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={processing}
              onClick={onOpen}
              className="min-h-11 gap-1.5 sm:min-h-7"
            >
              {openLabel}
              <ArrowUpRight size={12} weight="light" aria-hidden data-icon="inline-end" />
            </Button>
          ) : null}
          {onDownload ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={processing}
              onClick={onDownload}
              className="min-h-11 gap-1.5 sm:min-h-7"
            >
              <DownloadSimple size={12} weight="light" aria-hidden data-icon="inline-start" />
              {downloadLabel}
            </Button>
          ) : null}
          {processing ? (
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              Actions unlock when ready
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { ReportCard }
