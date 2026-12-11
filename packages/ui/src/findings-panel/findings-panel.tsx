import * as React from "react"
import {
  ArrowUpRightIcon as ArrowUpRight,
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
  InfoIcon as Info,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import {
  findingsPanelChipVariants,
  findingsPanelVariants,
  type FindingsPanelVariantProps,
} from "./findings-panel.variants"
import type {
  FindingsPanelFilter,
  FindingsPanelItem,
  FindingsPanelProps,
  FindingsPanelSeverity,
} from "./findings-panel.types"

const GROUP_ORDER: FindingsPanelSeverity[] = ["critical", "warning", "info"]

const GROUP_META: Record<FindingsPanelSeverity, { label: string; text: string }> = {
  critical: { label: "Critical", text: "text-rx-rose" },
  warning: { label: "Warning", text: "text-rx-amber" },
  info: { label: "Info", text: "text-rx-sky" },
}

const FILTERS: { value: FindingsPanelFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "critical", label: "Critical" },
  { value: "warning", label: "Warning" },
  { value: "info", label: "Info" },
]

function acknowledgedSet(ids: string[] | undefined) {
  return new Set(ids ?? [])
}

function FindingsPanel({
  title = "Findings",
  subtitle,
  findings,
  filter,
  defaultFilter = "all",
  onFilterChange,
  defaultAcknowledgedIds,
  onAcknowledge,
  emptyLabel = "No findings reported.",
  filteredEmptyLabel = "No findings match this filter.",
  variant,
  className,
  ...props
}: FindingsPanelProps & FindingsPanelVariantProps) {
  const [internalFilter, setInternalFilter] = React.useState<FindingsPanelFilter>(defaultFilter)
  const activeFilter = filter ?? internalFilter
  const [acknowledged, setAcknowledged] = React.useState<Set<string>>(() =>
    acknowledgedSet(defaultAcknowledgedIds),
  )
  const [collapsed, setCollapsed] = React.useState<Record<string, boolean>>({})

  const visible = React.useMemo(
    () =>
      activeFilter === "all"
        ? findings
        : findings.filter((f) => (f.severity ?? "info") === activeFilter),
    [findings, activeFilter],
  )

  const groups = React.useMemo(
    () =>
      GROUP_ORDER.map((severity) => ({
        severity,
        items: visible.filter((f) => (f.severity ?? "info") === severity),
      })).filter((group) => group.items.length > 0),
    [visible],
  )

  const chooseFilter = (next: FindingsPanelFilter) => {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  const toggleAcknowledge = (item: FindingsPanelItem) => {
    const nowAcknowledged = !acknowledged.has(item.id)
    setAcknowledged((prev) => {
      const next = new Set(prev)
      if (nowAcknowledged) {
        next.add(item.id)
      } else {
        next.delete(item.id)
      }
      return next
    })
    onAcknowledge?.(item.id, nowAcknowledged)
  }

  const countFor = (value: FindingsPanelFilter) =>
    value === "all"
      ? findings.length
      : findings.filter((f) => (f.severity ?? "info") === value).length

  const openCount = findings.filter((f) => !acknowledged.has(f.id)).length

  return (
    <section
      data-slot="findings-panel"
      aria-label={title}
      className={cn(findingsPanelVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-sm font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.62rem] tracking-wide uppercase"
        >
          {openCount} open · {findings.length} total
        </Badge>
      </div>

      <div role="group" aria-label="Filter findings by severity" className="flex flex-wrap gap-1.5">
        {FILTERS.map((entry) => {
          const selected = activeFilter === entry.value
          return (
            <button
              key={entry.value}
              type="button"
              aria-pressed={selected}
              onClick={() => chooseFilter(entry.value)}
              className={cn(findingsPanelChipVariants({ selected }))}
            >
              <span>{entry.label}</span>
              <span className="font-dotmatrix text-[0.62rem] tabular-nums opacity-70">
                {countFor(entry.value)}
              </span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-6 text-center text-sm font-normal text-muted-foreground">
          {findings.length === 0 ? emptyLabel : filteredEmptyLabel}
        </p>
      ) : (
        <div key={activeFilter} className="s02-list-in grid max-h-96 gap-3 overflow-y-auto overscroll-contain pr-0.5">
          {groups.map((group) => {
            const meta = GROUP_META[group.severity]
            const SeverityIcon = group.severity === "info" ? Info : Warning
            const isCollapsed = !!collapsed[group.severity]
            return (
              <section key={group.severity} aria-label={`${meta.label} findings`} className="grid gap-2">
                <button
                  type="button"
                  aria-label={`Toggle ${meta.label} findings`}
                  aria-expanded={!isCollapsed}
                  onClick={() =>
                    setCollapsed((prev) => ({ ...prev, [group.severity]: !prev[group.severity] }))
                  }
                  className="flex min-h-11 w-full items-center gap-2 rounded-md py-1 text-left transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                >
                  <CaretDown
                    size={14}
                    weight="light"
                    aria-hidden
                    className={cn(
                      "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      isCollapsed && "-rotate-90",
                    )}
                  />
                  <span aria-hidden className={cn("inline-flex shrink-0", meta.text)}>
                    <SeverityIcon size={14} weight="light" />
                  </span>
                  <span className="font-dotmatrix text-[0.68rem] tracking-wide text-foreground uppercase">
                    {meta.label}
                  </span>
                  <Badge
                    variant="outline"
                    className="border-border/35 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums"
                  >
                    {group.items.length}
                  </Badge>
                </button>

                <div
                  data-slot="findings-group-body"
                  data-collapsed={isCollapsed || undefined}
                  inert={isCollapsed}
                  aria-hidden={isCollapsed}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    isCollapsed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                  <ul className="grid gap-1.5">
                    {group.items.map((finding) => {
                      const isAck = acknowledged.has(finding.id)
                      return (
                        <li
                          key={finding.id}
                          data-severity={finding.severity ?? "info"}
                          className="flex min-w-0 items-start gap-2.5 rounded-lg bg-muted/35 px-3 py-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-sm leading-snug font-normal text-foreground">
                              {finding.title}
                            </p>
                            {finding.description ? (
                              <p className="mt-0.5 text-xs leading-relaxed font-normal text-muted-foreground">
                                {finding.description}
                              </p>
                            ) : null}
                            {(finding.time || finding.source || finding.evidenceHref) && (
                              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                                {(finding.source || finding.time) && (
                                  <span className="font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                                    {[finding.source, finding.time].filter(Boolean).join(" · ")}
                                  </span>
                                )}
                                {finding.evidenceHref ? (
                                  <a
                                    href={finding.evidenceHref}
                                    className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-xs font-normal text-brand transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:underline hover:underline-offset-2 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                                  >
                                    Evidence
                                    <ArrowUpRight size={12} weight="light" aria-hidden />
                                  </a>
                                ) : null}
                              </p>
                            )}
                          </div>
                          <Button
                            type="button"
                            size="icon-xs"
                            variant={isAck ? "secondary" : "ghost"}
                            aria-pressed={isAck}
                            aria-label={`${isAck ? "Acknowledged" : "Acknowledge"}: ${finding.title}`}
                            title={isAck ? "Acknowledged" : "Acknowledge"}
                            onClick={() => toggleAcknowledge(finding)}
                            className="min-h-11 min-w-11 shrink-0"
                          >
                            <Check size={12} weight="light" aria-hidden className={cn(isAck && "s02-check-pop")} />
                          </Button>
                        </li>
                      )
                    })}
                  </ul>
                  </div>
                </div>
              </section>
            )
          })}
        </div>
      )}
    </section>
  )
}

export { FindingsPanel }
