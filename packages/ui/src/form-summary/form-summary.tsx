import { OctagonXIcon, TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

import type { FormSummaryItem, FormSummaryProps } from "./form-summary.types"
import { formSummaryVariants, type FormSummaryVariantProps } from "./form-summary.variants"

function defaultTitle(count: number) {
  if (count === 1) return "There is 1 problem to fix"
  return `There are ${count} problems to fix`
}

function FormSummary({
  className,
  variant,
  size,
  items,
  title,
  onItemSelect,
  children,
  ...props
}: FormSummaryProps & FormSummaryVariantProps) {
  const list = items ?? []
  const hasContent = list.length > 0 || children !== undefined

  if (!hasContent) {
    return null
  }

  function handleSelect(item: FormSummaryItem) {
    if (item.fieldId && typeof document !== "undefined") {
      document.getElementById(item.fieldId)?.focus()
    }
    onItemSelect?.(item)
  }

  return (
    <div
      data-slot="form-summary"
      role="alert"
      className={cn(formSummaryVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <TriangleAlertIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0", variant === "neutral" ? "text-muted-foreground" : "text-destructive")}
        />
        <h2 className="min-w-0 flex-1 text-sm font-semibold text-foreground">
          {title ?? defaultTitle(list.length)}
        </h2>
        {list.length > 0 ? (
          <Badge variant={variant === "neutral" ? "outline" : "destructive"}>
            <span className="font-dotmatrix">{list.length}</span>
          </Badge>
        ) : null}
      </div>
      {children ?? (
        <ul className="grid gap-1">
          {list.map((item, index) => {
            const key = item.id ?? item.fieldId ?? `${item.label}-${index}`
            const labelContent = (
              <>
                <span className="min-w-0">{item.label}</span>
                {item.message ? (
                  <span className="min-w-0 text-muted-foreground">— {item.message}</span>
                ) : null}
              </>
            )
            const interactive = item.fieldId !== undefined || onItemSelect !== undefined

            return (
              <li key={key} className="flex min-w-0 items-start gap-1.5 text-sm font-normal text-foreground">
                <OctagonXIcon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-destructive" />
                {interactive ? (
                  <button
                    type="button"
                    data-slot="form-summary-item"
                    onClick={() => handleSelect(item)}
                    className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 rounded-md text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {labelContent}
                  </button>
                ) : (
                  <span className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">{labelContent}</span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { FormSummary }
