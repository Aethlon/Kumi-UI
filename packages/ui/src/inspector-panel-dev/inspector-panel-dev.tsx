import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  SlidersHorizontalIcon as SlidersHorizontal,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { inspectorPanelDevVariants, type InspectorPanelDevVariantProps } from "./inspector-panel-dev.variants"
import type { InspectorPanelDevProps } from "./inspector-panel-dev.types"

function InspectorPanelDev({
  title = "Inspector",
  subtitle,
  sections,
  selectedSectionId,
  onSelectSection,
  onClose,
  footerNote,
  emptyLabel = "Nothing selected.",
  className,
  variant,
  size = "md",
  ...props
}: InspectorPanelDevProps & InspectorPanelDevVariantProps) {
  const list = sections ?? []
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    for (const s of list) init[s.id] = s.defaultOpen ?? true
    return init
  })

  return (
    <aside data-slot="inspector-panel-dev" aria-label={title} className={cn(inspectorPanelDevVariants({ variant, size }), className)} {...props}>
      <div className="flex items-start gap-2.5 px-4 pt-4">
        <SlidersHorizontal size={16} weight="light" aria-hidden="true" className="mt-0.5 shrink-0 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {subtitle ? <p className="font-dotmatrix text-xs text-muted-foreground">{subtitle}</p> : null}
        </div>
        {onClose ? (
          <Button type="button" variant="ghost" size="icon-sm" className="min-h-11 min-w-11" aria-label="Close inspector" onClick={onClose}>
            <X size={16} weight="light" aria-hidden="true" />
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 px-4">
        {list.length === 0 ? (
          <p className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
        ) : (
          list.map((section) => {
            const open = openMap[section.id] ?? true
            const selected = selectedSectionId === section.id
            return (
              <div
                key={section.id}
                data-selected={selected || undefined}
                data-open={open || undefined}
                data-state={open ? "open" : "closed"}
                className={cn(
                  "overflow-hidden rounded-lg border border-border/35 bg-background/60 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  selected && "border-brand/50 bg-accent/70",
                )}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => {
                    setOpenMap((m) => ({ ...m, [section.id]: !open }))
                    onSelectSection?.(section.id)
                  }}
                  className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-normal text-foreground transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none"
                >
                  <span className="min-w-0 flex-1 truncate">{section.title}</span>
                  {section.meta ? <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{section.meta}</span> : null}
                  <CaretDown
                    size={14}
                    weight="light"
                    aria-hidden="true"
                    className={cn("shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none", open && "rotate-180")}
                  />
                </button>
                <div
                  inert={!open}
                  data-slot="inspector-section-body"
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    open
                      ? "opacity-100 [grid-template-rows:1fr] [visibility:visible]"
                      : "pointer-events-none opacity-0 [grid-template-rows:0fr] [visibility:hidden]",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-t border-border/35 px-3 py-2.5">
                      {section.content ?? (
                        <dl className="flex flex-col gap-1.5">
                          {(section.rows ?? []).map((row) => (
                            <div key={row.id} className="flex items-baseline justify-between gap-3">
                              <dt className="shrink-0 text-xs font-normal text-muted-foreground">{row.label}</dt>
                              <dd className="min-w-0 text-right">
                                <span className="block truncate font-dotmatrix text-xs text-foreground">{row.value}</span>
                                {row.meta ? <span className="block font-dotmatrix text-xs text-muted-foreground">{row.meta}</span> : null}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {footerNote ? (
        <p className="mx-4 border-t border-border/35 pt-2.5 pb-4 font-dotmatrix text-xs text-muted-foreground">{footerNote}</p>
      ) : (
        <div className="pb-4" />
      )}
    </aside>
  )
}

export { InspectorPanelDev }
