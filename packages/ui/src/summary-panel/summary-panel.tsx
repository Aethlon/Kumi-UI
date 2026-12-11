import * as React from "react"
import { FileTextIcon as FileText } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { summaryPanelVariants, type SummaryPanelVariantProps } from "./summary-panel.variants"
import type { SummaryPanelProps } from "./summary-panel.types"

function SummaryPanel({
  title = "Summary",
  subtitle,
  sections,
  activeId,
  defaultActiveId,
  emptyLabel = "No summary sections yet.",
  onSectionChange,
  variant,
  className,
  ...props
}: SummaryPanelProps & SummaryPanelVariantProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId,
  )

  const activeSection =
    sections.find((section) => section.id === (activeId ?? internalActive)) ??
    sections[0]

  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  function select(id: string) {
    if (activeId === undefined) setInternalActive(id)
    onSectionChange?.(id)
  }

  function onTabKeyDown(event: React.KeyboardEvent) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"]
    if (!keys.includes(event.key)) return
    const current = sections.findIndex((section) => section.id === activeSection?.id)
    if (current < 0) return
    event.preventDefault()
    let next = current
    if (event.key === "ArrowRight") next = (current + 1) % sections.length
    if (event.key === "ArrowLeft") next = (current - 1 + sections.length) % sections.length
    if (event.key === "Home") next = 0
    if (event.key === "End") next = sections.length - 1
    const section = sections[next]
    if (!section) return
    select(section.id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div
      data-slot="summary-panel"
      className={cn(
        summaryPanelVariants({ variant }),
        "flex flex-col gap-3 p-4",
        className,
      )}
      {...props}
    >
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

      {sections.length === 0 || !activeSection ? (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <>
          <div
            role="tablist"
            aria-label="Summary sections"
            onKeyDown={onTabKeyDown}
            className="flex flex-wrap gap-1.5"
          >
            {sections.map((section, sectionIndex) => {
              const isActive = section.id === activeSection.id
              const count = section.count ?? section.bullets?.length
              return (
                <button
                  key={section.id}
                  ref={(node) => {
                    tabRefs.current[sectionIndex] = node
                  }}
                  type="button"
                  role="tab"
                  tabIndex={isActive ? 0 : -1}
                  id={`summary-panel-tab-${section.id}`}
                  aria-selected={isActive}
                  aria-controls={`summary-panel-body-${section.id}`}
                  data-slot="summary-panel-tab"
                  data-active={isActive || undefined}
                  onClick={() => select(section.id)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 px-2.5 text-sm font-normal whitespace-nowrap transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/40 text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  {section.title}
                  {count !== undefined && count > 0 ? (
                    <Badge
                      variant={isActive ? "secondary" : "outline"}
                      className="font-dotmatrix text-[0.6rem]"
                    >
                      {count}
                    </Badge>
                  ) : null}
                </button>
              )
            })}
          </div>

          <div
            key={activeSection.id}
            role="tabpanel"
            id={`summary-panel-body-${activeSection.id}`}
            aria-labelledby={`summary-panel-tab-${activeSection.id}`}
            data-slot="summary-panel-body"
            className="s02-list-in flex flex-col gap-2.5 rounded-lg bg-muted/35 px-3.5 py-3"
          >
            <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {activeSection.title}
              {activeSection.count ?? activeSection.bullets?.length
                ? ` · ${activeSection.count ?? activeSection.bullets?.length}`
                : ""}
            </p>
            {activeSection.body ? (
              <div className="text-sm font-normal break-words text-foreground">
                {activeSection.body}
              </div>
            ) : null}
            {activeSection.bullets && activeSection.bullets.length > 0 ? (
              <ul className="grid gap-1.5">
                {activeSection.bullets.map((bullet, index) => (
                  <li
                    key={index}
                    className="flex min-w-0 items-start gap-2 text-sm font-normal break-words text-muted-foreground"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand"
                    />
                    <span className="min-w-0">{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {!activeSection.body &&
            (!activeSection.bullets || activeSection.bullets.length === 0) ? (
              <p className="text-sm font-normal text-muted-foreground">
                Nothing to summarise in this section yet.
              </p>
            ) : null}
          </div>
        </>
      )}
    </div>
  )
}

export { SummaryPanel }
