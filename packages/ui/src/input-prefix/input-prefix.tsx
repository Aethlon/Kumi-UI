import { cn } from "@kumi/utils"

import type { InputPrefixProps } from "./input-prefix.types"
import { inputPrefixVariants, type InputPrefixVariantProps } from "./input-prefix.variants"

function InputPrefix({
  className,
  size,
  tone,
  prefix,
  children,
  ...props
}: InputPrefixProps & InputPrefixVariantProps) {
  return (
    <div
      data-slot="input-prefix"
      className={cn(inputPrefixVariants({ size, tone }), className)}
      {...props}
    >
      {prefix ? (
        <span
          data-slot="input-prefix-slot"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-1.5 pl-3 text-sm font-normal select-none [&>svg]:size-4 [&>svg]:shrink-0 transition-[color,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none group-focus-within/input-prefix:text-foreground"
        >
          {prefix}
        </span>
      ) : null}
      {children}
    </div>
  )
}

export { InputPrefix }
