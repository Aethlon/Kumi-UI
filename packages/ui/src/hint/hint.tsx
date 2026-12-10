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
      className={cn(hintVariants({ variant, size }), className)}
      {...props}
    >
      {icon ? (
        <span
          data-slot="hint-icon"
          aria-hidden
          className="mt-px shrink-0 text-muted-foreground [&>svg]:size-3.5"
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
