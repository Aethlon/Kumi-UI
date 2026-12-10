import { cn } from "@kumi/utils"

import { hintVariants, type HintVariantProps } from "./hint.variants"
import type { HintProps } from "./hint.types"

function Hint({
  icon,
  variant,
  size,
  className,
  children,
  ...props
}: HintProps & HintVariantProps) {
  return (
    <p
      data-slot="hint"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(hintVariants({ variant, size }), className)}
      {...props}
    >
      {icon ? (
        <span
          data-slot="hint-icon"
          aria-hidden
          className="mt-px shrink-0 text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] [&>svg]:size-3.5 motion-safe:[animation:s02-item-in_180ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {icon}
        </span>
      ) : null}
      <span data-slot="hint-content" className="min-w-0 font-normal">
        {children}
      </span>
    </p>
  )
}

export { Hint }
