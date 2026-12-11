import * as React from "react"
import {
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  FileTextIcon as FileText,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { reportPanelVariants, type ReportPanelVariantProps } from "./report-panel.variants"
import type { ReportPanelProps } from "./report-panel.types"

function ReportPanel({
  title = "Report",
  subtitle,
  sections,
  activeId,
  defaultActiveId,
  emptyLabel = "No report sections yet.",
  onSectionChange,
  variant,
  className,
  ...props
}: ReportPanelProps & ReportPanelVariantProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId,
  )

  const activeIndex = Math.max(
    0,
    sections.findIndex(
      (section) => section.id === (activeId ?? internalActive),
    ),
  )
  const activeSection = sections[activeIndex]
  const hasPrev = activeIndex > 0
  const hasNext = activeIndex >= 0 && activeIndex < sections.length - 1

  function select(id: string) {
    if (activeId === undefined) setInternalActive(id)
    onSectionChange?.(id)
  }

  function step(direction: 1 | -1) {
    const next = sections[activeIndex + direction]
    if (next) select(next.id)
  }

  return (
    <div
      data-slot="report-panel"
      className={cn(reportPanelVariants({ variant }), "flex flex-col gap-3 p-4", className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-base font-semibold text-foreground">
            <FileText
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground"
            />
            <span className="min-w-0">{title}</span>
          </p>
          {subtitle ? (
            <p className="mt-1 text-sm font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        {sections.length > 0 ? (
          <Badge
            variant="secondary"
            className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest uppercase"
          >
            Section {activeIndex + 1}/{sections.length}
          </Badge>
        ) : null}
      </div>

      {sections.length === 0 || !activeSection ? (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <>
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
            <nav
              aria-label="Report sections"
              className="s02-list-in flex shrink-0 flex-wrap gap-1.5 sm:w-44 sm:flex-col sm:flex-nowrap"
            >
              {sections.map((section, index) => {
                const isActive = section.id === activeSection.id
                return (
                  <button
                    key={section.id}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    data-slot="report-panel-nav-item"
                    data-active={isActive || undefined}
                    onClick={() => select(section.id)}
                    className={cn(
                      "inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-7 sm:w-full",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/40 text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <span
                      aria-hidden
                      className="shrink-0 font-dotmatrix text-[0.65rem]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{section.title}</span>
                  </button>
                )
              })}
            </nav>

            <div
              key={activeSection.id}
              data-slot="report-panel-body"
              tabIndex={0}
              aria-label={`${activeSection.title} section content`}
              className="max-h-80 min-w-0 flex-1 overflow-y-auto overscroll-contain rounded-lg bg-muted/35 px-4 py-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:animate-[s02-list-in_220ms_var(--ease-snappy)] motion-reduce:animate-none sm:max-h-96"
            >
              <p className="text-sm font-semibold text-foreground">
                {activeSection.title}
              </p>
              {activeSection.meta ? (
                <p className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                  {activeSection.meta}
                </p>
              ) : null}
              <div className="mt-2 text-sm leading-6 font-normal break-words text-muted-foreground [&_p]:mb-3 [&_p:last-child]:mb-0">
                {activeSection.body}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={!hasPrev}
              onClick={() => step(-1)}
              className="min-h-11 gap-1.5 sm:min-h-7"
            >
              <ArrowLeft size={12} weight="light" aria-hidden data-icon="inline-start" />
              Previous section
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={!hasNext}
              onClick={() => step(1)}
              className="min-h-11 gap-1.5 sm:min-h-7"
            >
              Next section
              <ArrowRight size={12} weight="light" aria-hidden data-icon="inline-end" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export { ReportPanel }
