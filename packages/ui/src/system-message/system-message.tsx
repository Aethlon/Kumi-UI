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
      data-variant={variant ?? undefined}
      data-size={size ?? undefined}
      className={cn(systemMessageVariants({ variant, size }), className)}
      {...props}
    >
      <span
        key={typeof children === "string" ? children : undefined}
        role="note"
        data-slot="system-message-pill"
        className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-lg border border-border/35 bg-muted/50 px-3 py-1.5 text-sm font-normal text-muted-foreground transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:transition-none motion-reduce:animate-none"
      >
        <span aria-hidden className="inline-flex shrink-0">
          {icon ?? <InfoIcon className="size-3.5" />}
        </span>
        <span className="min-w-0 break-words">{children}</span>
      </span>
    </div>
  )
}

export { SystemMessage }
