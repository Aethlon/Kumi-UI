import { InfoIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { systemMessageVariants, type SystemMessageVariantProps } from "./system-message.variants"
import type { SystemMessageProps } from "./system-message.types"

function SystemMessage({
  icon,
  variant,
  size,
  className,
  children,
  ...props
}: SystemMessageProps & SystemMessageVariantProps) {
  return (
    <div
      data-slot="system-message"
      className={cn(systemMessageVariants({ variant, size }), className)}
      {...props}
    >
      <span
        role="note"
        data-slot="system-message-pill"
        className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-lg border border-border/35 bg-muted/50 px-3 py-1.5 text-sm font-normal text-muted-foreground"
      >
        <span aria-hidden className="inline-flex shrink-0">
          {icon ?? <InfoIcon className="size-3.5" />}
        </span>
        <span className="min-w-0 truncate">{children}</span>
      </span>
    </div>
  )
}

export { SystemMessage }
