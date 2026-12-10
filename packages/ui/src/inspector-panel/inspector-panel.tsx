import * as React from "react"

import { cn } from "@kumi/utils"
import { ChevronDownIcon, XIcon } from "@kumi/icons"

import { Button } from "../button/button"
import { inspectorPanelVariants, type InspectorPanelVariantProps } from "./inspector-panel.variants"
import type { InspectorPanelProps } from "./inspector-panel.types"

function InspectorPanel({
  title = "Inspector",
  description,
  sections,
  emptyLabel = "Nothing selected.",
  footerNote,
  onClose,
  className,
  variant,
  size = "md",
  ...props
}: InspectorPanelProps & InspectorPanelVariantProps) {
  const list = sections ?? []
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    for (const s of list) init[s.id] = s.defaultOpen ?? true
    return init
  })

  return (
    <aside data-slot="inspector-panel" aria-label={title} className={cn(inspectorPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex items-start gap-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {description ? <p className="font-dotmatrix text-xs text-muted-foreground">{description}</p> : null}
        </div>
        {onClose ? (
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Close inspector" onClick={onClose}>
            <XIcon aria-hidden="true" />
          </Button>
        ) : null}
      </div>
      {list.length ? (
        <div className="flex flex-col gap-1.5">
          {list.map((section) => {
            const open = openMap[section.id] ?? true
            return (
              <div key={section.id} className="rounded-lg border border-border/35 bg-background/60">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenMap((m) => ({ ...m, [section.id]: !open }))}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal text-foreground transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>{section.title}</span>
                  <ChevronDownIcon aria-hidden="true" className={cn("shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)]", open ? "rotate-180" : "")} />
                </button>
                {open ? (
                  <dl className="flex flex-col gap-1 px-2.5 pb-2.5">
                    {section.rows.map((row) => (
                      <div key={row.id} className="flex items-baseline justify-between gap-3">
                        <dt className="text-xs font-normal text-muted-foreground">{row.label}</dt>
                        <dd className="text-right">
                          <span className="block truncate text-sm font-normal text-foreground">{row.value}</span>
                          {row.meta ? <span className="block font-dotmatrix text-xs text-muted-foreground">{row.meta}</span> : null}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            )
          })}
        </div>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      )}
      {footerNote ? <p className="border-t border-border/35 pt-2.5 font-dotmatrix text-xs text-muted-foreground">{footerNote}</p> : null}
    </aside>
  )
}

export { InspectorPanel }
