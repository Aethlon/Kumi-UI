import * as React from "react"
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

  // Presence: when the problems clear, the summary plays its faster
  // exit (data-closed -> s02-dialog-out) and only unmounts when the
  // tween ends. Under reduced motion it unmounts immediately. A
  // summary that starts empty never mounts, as before.
  const [present, setPresent] = React.useState(hasContent)
  const [closing, setClosing] = React.useState(false)
  // Freeze the last count while the exit plays so the closing frame
  // still reads "There is 1 problem to fix", never "0 problems".
  const [lastCount, setLastCount] = React.useState(list.length)
  const [lastList, setLastList] = React.useState(list)
  const listRef = React.useRef(list)
  listRef.current = list
  React.useEffect(() => {
    if (listRef.current.length > 0) {
      setLastCount(listRef.current.length)
      setLastList(listRef.current)
    }
  }, [list.length])
  const shownCount = closing ? lastCount : list.length
  const shownList = closing ? lastList : list

  React.useEffect(() => {
    if (hasContent) {
      setPresent(true)
      setClosing(false)
      return
    }
    if (!present) return
    const reduceMotion =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion) {
      setPresent(false)
      setClosing(false)
      return
    }
    setClosing(true)
    const timer = window.setTimeout(() => {
      setPresent(false)
      setClosing(false)
    }, 180)
    return () => window.clearTimeout(timer)
  }, [hasContent, present])

  if (!present) {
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
      data-open={!closing || undefined}
      data-closed={closing || undefined}
      aria-hidden={closing || undefined}
      inert={closing || undefined}
      role="alert"
      className={cn(
        formSummaryVariants({ variant, size }),
        "data-open:s02-dialog-in data-closed:s02-dialog-out",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <TriangleAlertIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0", variant === "neutral" ? "text-muted-foreground" : "text-destructive")}
        />
        <h2 className="min-w-0 flex-1 text-sm font-semibold text-foreground">
          {title ?? defaultTitle(shownCount)}
        </h2>
        {shownCount > 0 ? (
          <Badge key={shownCount} variant={variant === "neutral" ? "outline" : "destructive"} className="s02-pop-in motion-reduce:animate-none">
            <span className="font-dotmatrix">{shownCount}</span>
          </Badge>
        ) : null}
      </div>
      {children ?? (
        <ul className="s02-list-in grid gap-1">
          {shownList.map((item, index) => {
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
                    className="flex min-w-0 flex-wrap items-center gap-x-1.5 rounded-md px-1 -mx-1 py-1 min-h-11 touch-manipulation text-left outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-9"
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
