import * as React from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import type { FormSectionProps } from "./form-section.types"
import { formSectionVariants, type FormSectionVariantProps } from "./form-section.variants"

function FormSection({
  className,
  variant,
  size,
  title,
  description,
  meta,
  collapsible = false,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  children,
  ...props
}: FormSectionProps & FormSectionVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const regionId = `form-section-${generatedId}-region`
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen
  const hasHeader = title !== undefined || description !== undefined || meta !== undefined

  function toggle() {
    const next = !open
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const heading = collapsible && title ? (
    <h2 className="text-base font-semibold text-foreground">
      <button
        type="button"
        data-slot="form-section-toggle"
        aria-expanded={open}
        aria-controls={regionId}
        onClick={toggle}
        className="-mx-1 inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-md px-1 text-left outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-9"
      >
        <span className="min-w-0">{title}</span>
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className={cn(
            "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open ? "rotate-0" : "-rotate-90",
          )}
        />
      </button>
    </h2>
  ) : title ? (
    <h2 className="text-base font-semibold text-foreground">{title}</h2>
  ) : null

  return (
    <section data-slot="form-section" className={cn(formSectionVariants({ variant, size }), className)} {...props}>
      {hasHeader ? (
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="grid min-w-0 gap-1">
            {heading}
            {description ? (
              <p className="text-sm font-normal text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {meta ? (
            <div data-slot="form-section-meta" className="shrink-0">
              {meta}
            </div>
          ) : null}
        </div>
      ) : null}
      {collapsible ? (
        <div
          id={regionId}
          data-slot="form-section-region"
          data-open={open || undefined}
          data-closed={!open || undefined}
          aria-hidden={!open || undefined}
          inert={!open || undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-[250ms] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 min-w-0 overflow-hidden">{children}</div>
        </div>
      ) : (
        children
      )}
    </section>
  )
}

export { FormSection }
