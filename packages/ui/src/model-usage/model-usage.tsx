import * as React from "react"

import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

type ModelUsageMetric = "tokens" | "cost" | "requests"

interface ModelUsageModel {
  label: string
  /** Fallback value used for any metric that has no dedicated field. */
  value: number
  tokens?: number
  cost?: number
  requests?: number
  color?: string
}

interface ModelUsageCompany {
  name: string
  models: ModelUsageModel[]
}

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-cyan)",
  "var(--rx-orange)",
]

const METRIC_OPTIONS: { value: ModelUsageMetric; label: string }[] = [
  { value: "tokens", label: "Tokens" },
  { value: "cost", label: "Cost" },
  { value: "requests", label: "Requests" },
]

function metricValue(model: ModelUsageModel, metric: ModelUsageMetric) {
  const raw = model[metric] ?? model.value
  return Math.max(0, Number.isFinite(raw) ? raw : 0)
}

function formatCompact(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000)
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function formatValue(value: number, metric: ModelUsageMetric) {
  if (metric === "cost") return `$${value.toFixed(2)}`
  if (metric === "requests") return Math.round(value).toLocaleString("en-US")
  return formatCompact(value)
}

interface HoveredSegment {
  company: string
  label: string
  value: number
}

/*
 * ModelUsage — one 100% stacked bar per company. The Tokens / Cost /
 * Requests segmented control switches which field drives the widths and
 * the mono totals; hovering (or focusing) a segment reads out its value.
 */
function ModelUsage({
  companies,
  title = "Model usage by company",
  metric,
  defaultMetric = "tokens",
  onMetricChange,
  className,
}: {
  companies: ModelUsageCompany[]
  title?: string
  metric?: ModelUsageMetric
  defaultMetric?: ModelUsageMetric
  onMetricChange?: (metric: ModelUsageMetric) => void
  className?: string
}) {
  const [internalMetric, setInternalMetric] =
    React.useState<ModelUsageMetric>(defaultMetric)
  const [hovered, setHovered] = React.useState<HoveredSegment | null>(null)

  const activeMetric = metric ?? internalMetric

  function selectMetric(next: string) {
    const nextMetric = next as ModelUsageMetric
    if (metric === undefined) setInternalMetric(nextMetric)
    onMetricChange?.(nextMetric)
    setHovered(null)
  }

  /* One stable colour per model label, in first-appearance order. */
  const labelColors = React.useMemo(() => {
    const map = new Map<string, string>()
    for (const company of companies) {
      for (const model of company.models) {
        if (!map.has(model.label)) {
          map.set(
            model.label,
            model.color ?? PALETTE[map.size % PALETTE.length],
          )
        }
      }
    }
    return map
  }, [companies])

  const rows = companies.map((company) => {
    const total = company.models.reduce(
      (sum, model) => sum + metricValue(model, activeMetric),
      0,
    )
    return { company, total }
  })

  const grandTotal = rows.reduce((sum, row) => sum + row.total, 0)

  const legend = React.useMemo(() => {
    const totals = new Map<string, number>()
    for (const company of companies) {
      for (const model of company.models) {
        totals.set(
          model.label,
          (totals.get(model.label) ?? 0) +
            metricValue(model, activeMetric),
        )
      }
    }
    return [...totals.entries()].map(([label, value]) => ({ label, value }))
  }, [companies, activeMetric])

  function clearHovered(segment: HoveredSegment) {
    setHovered((current) =>
      current?.company === segment.company && current?.label === segment.label
        ? null
        : current,
    )
  }

  return (
    <div
      data-slot="model-usage"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <SegmentedControl
          size="sm"
          className="ml-auto"
          options={METRIC_OPTIONS}
          value={activeMetric}
          onValueChange={selectMetric}
        />
      </div>

      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
      >
        {hovered
          ? `${hovered.company} · ${hovered.label} · ${formatValue(hovered.value, activeMetric)}`
          : `${formatValue(grandTotal, activeMetric)} TOTAL`}
      </p>

      {companies.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No usage yet.
        </p>
      ) : (
        <div className="grid gap-2.5">
          {rows.map(({ company, total }, companyIndex) => (
            <div
              key={`${company.name}-${companyIndex}`}
              className="grid grid-cols-[5.5rem_1fr_4.25rem] items-center gap-3"
            >
              <span className="truncate text-sm font-normal text-foreground">
                {company.name}
              </span>
              <div
                role="img"
                aria-label={`${company.name}: ${formatValue(total, activeMetric)} ${activeMetric}`}
                className="flex h-3.5 w-full overflow-hidden rounded-full bg-muted"
              >
                {company.models.map((model, index) => {
                  const value = metricValue(model, activeMetric)
                  const segment: HoveredSegment = {
                    company: company.name,
                    label: model.label,
                    value,
                  }
                  const isHovered =
                    hovered?.company === segment.company &&
                    hovered?.label === segment.label
                  const dimmed = hovered !== null && !isHovered
                  return (
                    <span
                      key={`${model.label}-${index}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`${company.name}, ${model.label}: ${formatValue(value, activeMetric)} ${activeMetric}`}
                      title={`${model.label}: ${formatValue(value, activeMetric)}`}
                      className={cn(
                        "h-full outline-none transition-[width,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        dimmed && "opacity-35",
                      )}
                      style={{
                        width: total > 0 ? `${(value / total) * 100}%` : "0%",
                        transitionDelay: `${Math.min(index * 40, 200)}ms`,
                        background:
                          labelColors.get(model.label) ??
                          PALETTE[index % PALETTE.length],
                      }}
                      onMouseEnter={() => setHovered(segment)}
                      onMouseLeave={() => clearHovered(segment)}
                      onFocus={() => setHovered(segment)}
                      onBlur={() => clearHovered(segment)}
                    />
                  )
                })}
              </div>
              <span className="text-right font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {formatValue(total, activeMetric)}
              </span>
            </div>
          ))}
        </div>
      )}

      {legend.length > 0 ? (
        <ul
          className="flex flex-wrap gap-x-4 gap-y-1.5"
          aria-label="Models"
        >
          {legend.map(({ label, value }) => (
            <li
              key={label}
              className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
            >
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: labelColors.get(label) }}
              />
              {label}
              <span className="font-dotmatrix text-foreground tabular-nums">
                {formatValue(value, activeMetric)}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { ModelUsage }
export type {
  ModelUsageCompany,
  ModelUsageMetric,
  ModelUsageModel,
}
