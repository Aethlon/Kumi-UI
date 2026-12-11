import * as React from "react"
import { CheckIcon as Check, FileTextIcon as FileText, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { fileReviewVariants, type FileReviewVariantProps } from "./file-review.variants"
import type { FileReviewItem, FileReviewProps, FileReviewStatus } from "./file-review.types"

/*
 * FileReview - a list of file rows, each with Approve/Reject actions and
 * a status badge. Decisions update local (or controlled) state and fire
 * onStatusChange; the summary line tracks the counts as dotmatrix meta.
 */
function FileReview({
  label = "Files to review",
  value,
  defaultValue = [],
  onValueChange,
  onStatusChange,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: FileReviewProps & FileReviewVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `review-${generatedId}`
  const [internal, setInternal] = React.useState<FileReviewItem[]>(defaultValue)
  const items = value ?? internal

  const approved = items.filter((item) => item.status === "approved").length
  const rejected = items.filter((item) => item.status === "rejected").length
  const pending = items.length - approved - rejected

  function decide(item: FileReviewItem, status: Exclude<FileReviewStatus, "pending">) {
    if (disabled) return
    const next = items.map((entry) => (entry.id === item.id ? { ...entry, status } : entry))
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    onStatusChange?.({ ...item, status }, status)
  }

  return (
    <div data-slot="file-review" className={cn(fileReviewVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
          {label}
        </span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span key={`${approved}-${rejected}-${pending}`} className="s02-pop-in inline-block">
            {approved} approved / {rejected} rejected / {pending} pending
          </span>
        </span>
      </div>

      {items.length === 0 ? (
        <p className="s02-pop-in text-xs font-normal text-muted-foreground">No files waiting for review.</p>
      ) : (
        <ul className="grid gap-2" aria-labelledby={`${groupId}-label`}>
          {items.map((item) => {
            const status: FileReviewStatus = item.status ?? "pending"
            return (
              <li
                key={item.id}
                data-status={status}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-background px-3 py-2 transition-[background-color,border-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:border-border/60 hover:bg-muted/30 focus-within:border-border/60"
              >
                <FileText size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">{item.name}</span>
                  {item.meta ? <span className="block font-dotmatrix text-xs text-muted-foreground">{item.meta}</span> : null}
                </span>
                <span key={status} className="s02-pop-in inline-flex">
                  {status === "approved" ? (
                    <Badge variant="secondary" className="font-dotmatrix text-rx-emerald">
                      approved
                    </Badge>
                  ) : status === "rejected" ? (
                    <Badge variant="destructive" className="font-dotmatrix">
                      rejected
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="font-dotmatrix">
                      pending
                    </Badge>
                  )}
                </span>
                <span className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    aria-label={`Approve ${item.name}`}
                    aria-pressed={status === "approved"}
                    className="min-h-11"
                    disabled={disabled}
                    onClick={() => decide(item, "approved")}
                  >
                    <Check data-icon="inline-start" aria-hidden />
                    Approve
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    aria-label={`Reject ${item.name}`}
                    aria-pressed={status === "rejected"}
                    className="min-h-11"
                    disabled={disabled}
                    onClick={() => decide(item, "rejected")}
                  >
                    <X data-icon="inline-start" aria-hidden />
                    Reject
                  </Button>
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { FileReview }
