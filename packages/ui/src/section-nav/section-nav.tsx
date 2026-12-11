import * as React from "react"

import { cn } from "@kumi/utils"

import { sectionNavVariants, type SectionNavVariantProps } from "./section-nav.variants"
import type { SectionNavProps } from "./section-nav.types"

function SectionNav({
  sections,
  activeId,
  defaultActiveId,
  orientation = "vertical",
  title,
  onSelect,
  className,
  variant,
  size,
  ...props
}: SectionNavProps & SectionNavVariantProps) {
  const [internal, setInternal] = React.useState<string | undefined>(
    () => defaultActiveId ?? sections.find((section) => !section.disabled)?.id,
  )
  const current = activeId ?? internal
  const vertical = orientation === "vertical"

  return (
    <nav
      data-slot="section-nav"
      aria-label={props["aria-label"] ?? "Sections"}
      className={cn(sectionNavVariants({ variant, size }), className)}
      {...props}
    >
      {title ? <p className="px-2.5 pb-1.5 text-sm font-semibold text-foreground">{title}</p> : null}
      <ul className={cn("flex gap-1", vertical ? "flex-col border-l border-border/35" : "flex-row flex-wrap items-center")}>
        {sections.map((section) => {
          const active = section.id === current
          return (
            <li key={section.id} className="relative flex">
              {vertical ? (
                <span
                  aria-hidden="true"
                  data-state={active ? "active" : "inactive"}
                  className={cn(
                    "absolute inset-y-1 -left-px w-0.5 rounded-full transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    active ? "scale-y-100 bg-brand opacity-100" : "scale-y-50 bg-transparent opacity-0",
                  )}
                />
              ) : null}
              <a
                href={section.href ?? `#${section.id}`}
                aria-current={active ? "location" : undefined}
                aria-disabled={section.disabled || undefined}
                tabIndex={section.disabled ? -1 : undefined}
                data-active={active || undefined}
                className={cn(
                  "inline-flex min-h-11 min-w-0 flex-1 flex-col justify-center gap-0.5 rounded-lg px-2.5 py-1.5 font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none",
                  active ? "bg-accent/60 text-foreground" : "text-muted-foreground",
                  section.disabled && "pointer-events-none opacity-50",
                )}
                onClick={(event) => {
                  if (section.disabled) { event.preventDefault(); return }
                  setInternal(section.id)
                  onSelect?.(section)
                }}
              >
                <span className="truncate">{section.label}</span>
                {section.description ? (
                  <span className="truncate text-xs text-muted-foreground">{section.description}</span>
                ) : null}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { SectionNav }
