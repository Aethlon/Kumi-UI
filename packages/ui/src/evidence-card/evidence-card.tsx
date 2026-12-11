import * as React from "react"
import {
  ArrowSquareOutIcon as ArrowSquareOut,
  CircleCheckIcon as CheckCircle,
  DatabaseIcon as Database,
  EyeIcon as Eye,
  FileTextIcon as FileText,
  GlobeIcon as Globe,
  QuotesIcon as Quotes,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { evidenceCardVariants, type EvidenceCardVariantProps } from "./evidence-card.variants"
import type { EvidenceCardProps, EvidenceKind } from "./evidence-card.types"

const KIND_META: Record<EvidenceKind, { label: string; iconClass: string }> = {
  document: { label: "Document", iconClass: "bg-rx-sky/15 text-rx-sky" },
  web: { label: "Web", iconClass: "bg-rx-violet/15 text-rx-violet" },
  dataset: { label: "Dataset", iconClass: "bg-rx-emerald/15 text-rx-emerald" },
  observation: { label: "Observation", iconClass: "bg-rx-amber/15 text-rx-amber" },
  quote: { label: "Quote", iconClass: "bg-rx-cyan/15 text-rx-cyan" },
}

function KindIcon({ kind }: { kind: EvidenceKind }) {
  const props = { size: 16, weight: "light" as const, "aria-hidden": true }
  switch (kind) {
    case "web":
      return <Globe {...props} />
    case "dataset":
      return <Database {...props} />
    case "observation":
      return <Eye {...props} />
    case "quote":
      return <Quotes {...props} />
    default:
      return <FileText {...props} />
  }
}

function confidenceTone(confidence: number) {
  if (confidence >= 75) return { label: "High", bar: "bg-rx-emerald" }
  if (confidence >= 45) return { label: "Medium", bar: "bg-rx-amber" }
  return { label: "Low", bar: "bg-rx-rose" }
}

function EvidenceCard({
  title,
  source,
  excerpt,
  confidence,
  kind = "document",
  defaultVerified = false,
  onVerifiedChange,
  className,
  variant,
  size,
  ...props
}: EvidenceCardProps & EvidenceCardVariantProps) {
  const [verified, setVerified] = React.useState(defaultVerified)
  const [expanded, setExpanded] = React.useState(false)
  const clamped = Math.max(0, Math.min(100, Math.round(confidence)))
  const tone = confidenceTone(clamped)
  const meta = KIND_META[kind]
  const isLong = (excerpt?.length ?? 0) > 160

  function toggleVerified() {
    setVerified((prev) => {
      const next = !prev
      onVerifiedChange?.(next)
      return next
    })
  }

  return (
    <article
      data-slot="evidence-card"
      data-kind={kind}
      data-verified={verified || undefined}
      className={cn(evidenceCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", meta.iconClass)}
        >
          <KindIcon kind={kind} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-normal text-foreground">{title}</h3>
          <p className="mt-0.5 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span className="truncate text-xs font-normal text-muted-foreground">{source.label}</span>
            {source.host ? (
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{source.host}</span>
            ) : null}
          </p>
        </div>
        <Badge
          variant="outline"
          className="shrink-0 border-border/35 bg-muted/50 font-dotmatrix text-[0.65rem] text-muted-foreground"
        >
          {meta.label.toUpperCase()}
        </Badge>
      </div>

      {excerpt ? (
        <div>
          <p
            className="overflow-hidden text-sm font-normal leading-relaxed text-muted-foreground transition-[max-height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{
              maxHeight: isLong && !expanded ? "4.875rem" : isLong ? "40rem" : undefined,
            }}
          >
            {excerpt}
          </p>
          {isLong ? (
            <Button
              type="button"
              size="xs"
              variant="ghost"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-1 min-h-11 px-0 font-dotmatrix text-[0.7rem] text-foreground active:scale-[0.98] motion-reduce:active:scale-100"
            >
              {expanded ? "SHOW LESS" : "SHOW FULL EXCERPT"}
            </Button>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Confidence · {tone.label}
          </span>
          <span className="font-dotmatrix text-xs text-foreground tabular-nums">{clamped}%</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label={`Confidence ${clamped} percent`}
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              tone.bar,
            )}
            style={{ width: `${clamped}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border/25 pt-3">
        <Button
          type="button"
          size="sm"
          variant={verified ? "secondary" : "outline"}
          aria-pressed={verified}
          onClick={toggleVerified}
          className="min-h-11 gap-1.5 active:scale-[0.98] motion-reduce:active:scale-100"
        >
          {verified ? (
            <CheckCircle size={14} weight="light" aria-hidden className="text-rx-emerald" />
          ) : null}
          {verified ? "Verified" : "Mark verified"}
        </Button>
        {source.url ? (
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 py-1 font-dotmatrix text-[0.7rem] text-brand outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            OPEN SOURCE
            <ArrowSquareOut size={13} weight="light" aria-hidden />
          </a>
        ) : null}
      </div>
    </article>
  )
}

export { EvidenceCard }
