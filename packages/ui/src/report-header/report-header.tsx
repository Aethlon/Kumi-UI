import * as React from "react"
import {
  DownloadSimpleIcon as DownloadSimple,
  PrinterIcon as Printer,
  ShareNetworkIcon as ShareNetwork,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { reportHeaderVariants, type ReportHeaderVariantProps } from "./report-header.variants"
import type {
  ReportHeaderKind,
  ReportHeaderProps,
  ReportHeaderStatus,
} from "./report-header.types"

const KIND_LABEL: Record<ReportHeaderKind, string> = {
  report: "Report",
  analysis: "Analysis",
  audit: "Audit",
  forecast: "Forecast",
}

const STATUS_BADGE: Record<ReportHeaderStatus, "default" | "secondary" | "outline"> = {
  ready: "default",
  processing: "secondary",
  draft: "outline",
}

const STATUS_LABEL: Record<ReportHeaderStatus, string> = {
  ready: "Ready",
  processing: "Processing",
  draft: "Draft",
}

/* Status tint lives on the badge (the indicator) only; the printed
   Ready / Processing / Draft word always carries the meaning. */
const STATUS_TINT: Record<ReportHeaderStatus, string> = {
  ready: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  processing: "border-rx-sky/30 bg-rx-sky/15 text-rx-sky",
  draft: "border-border/35 bg-muted/50 text-muted-foreground",
}

function ReportHeader({
  title,
  subtitle,
  kind = "report",
  status = "ready",
  meta = [],
  shareLabel = "Share",
  downloadLabel = "Download",
  printLabel = "Print",
  onShare,
  onDownload,
  onPrint,
  variant,
  density,
  className,
  ...props
}: ReportHeaderProps & ReportHeaderVariantProps) {
  const [lastAction, setLastAction] = React.useState<string | null>(null)

  function run(label: string, handler?: () => void) {
    setLastAction(label)
    handler?.()
  }

  const hasActions = Boolean(onShare || onDownload || onPrint)

  return (
    <div
      data-slot="report-header"
      data-status={status}
      data-kind={kind}
      className={cn(
        reportHeaderVariants({ variant, density }),
        "flex flex-col gap-3",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2 className="min-w-0 text-lg font-semibold break-words text-foreground">
              {title}
            </h2>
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
          {subtitle ? (
            <p className="mt-1 max-w-prose text-sm font-normal break-words text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
          {meta.length > 0 ? (
            <p className="mt-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {meta.map((segment, index) => (
                <span key={index}>
                  {index > 0 ? <span aria-hidden> · </span> : null}
                  {segment}
                </span>
              ))}
            </p>
          ) : null}
        </div>

        {hasActions ? (
          <div className="flex shrink-0 flex-wrap gap-2">
            {onShare ? (
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => run("shared", onShare)}
                className="min-h-11 gap-1.5 sm:min-h-7"
              >
                <ShareNetwork size={12} weight="light" aria-hidden data-icon="inline-start" />
                {shareLabel}
              </Button>
            ) : null}
            {onDownload ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => run("downloaded", onDownload)}
                className="min-h-11 gap-1.5 sm:min-h-7"
              >
                <DownloadSimple size={12} weight="light" aria-hidden data-icon="inline-start" />
                {downloadLabel}
              </Button>
            ) : null}
            {onPrint ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => run("printed", onPrint)}
                className="min-h-11 gap-1.5 sm:min-h-7"
              >
                <Printer size={12} weight="light" aria-hidden data-icon="inline-start" />
                {printLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      {lastAction ? (
        <p
          key={lastAction}
          role="status"
          className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase motion-safe:animate-[s02-fade-in_180ms_var(--ease-snappy)_both]"
        >
          Last action · {lastAction}
        </p>
      ) : null}
    </div>
  )
}

export { ReportHeader }
