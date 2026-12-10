import { Paperclip } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { attachmentButtonVariants, type AttachmentButtonVariantProps } from "./attachment-button.variants"
import type { AttachmentButtonProps } from "./attachment-button.types"

/*
 * AttachmentButton — the composer's attach affordance. Shows the running
 * attachment count as a dotmatrix badge and disables itself at capacity.
 */
function AttachmentButton({
  label = "Attach",
  count = 0,
  maxCount,
  disabled = false,
  onAttach,
  variant,
  size,
  className,
  type = "button",
  "aria-label": ariaLabel,
  ...props
}: AttachmentButtonProps & AttachmentButtonVariantProps) {
  const atCapacity = maxCount !== undefined && count >= maxCount
  const isDisabled = disabled || atCapacity
  const countLabel =
    maxCount !== undefined ? `${count} of ${maxCount} attachments` : `${count} attachment${count === 1 ? "" : "s"}`

  return (
    <span data-slot="attachment-button" className={cn("relative inline-flex", attachmentButtonVariants({ variant, size }))}>
      <Button
        type={type}
        variant={variant === "quiet" ? "ghost" : "outline"}
        size={size === "sm" ? "sm" : "default"}
        disabled={isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-label={ariaLabel ?? (count > 0 ? `${label} file, ${countLabel}` : `Attach file`)}
        data-count={count}
        onClick={onAttach}
        className={cn("rounded-lg border-border/35", className)}
        {...props}
      >
        <Paperclip data-icon="inline-start" aria-hidden />
        {label}
        {count > 0 ? (
          <Badge
            variant="secondary"
            aria-label={countLabel}
            className="ml-1 h-5 min-w-5 px-1 font-dotmatrix text-brand tabular-nums"
          >
            {count}
          </Badge>
        ) : null}
      </Button>
      {atCapacity ? <span className="sr-only">Attachment limit reached</span> : null}
    </span>
  )
}

export { AttachmentButton }
