import { cn } from "@kumi/utils"

import type { RequiredMarkProps } from "./required-mark.types"
import { requiredMarkVariants, type RequiredMarkVariantProps } from "./required-mark.variants"

function RequiredMark({
  className,
  label = "required",
  tone,
  size,
  children = "*",
  ...props
}: RequiredMarkProps & RequiredMarkVariantProps) {
  return (
    <span
      data-slot="required-mark"
      data-tone={tone ?? "default"}
      className={cn(requiredMarkVariants({ tone, size }), className)}
      {...props}
    >
      <span aria-hidden="true" className="s02-dialog-in inline-block motion-reduce:animate-none">
        {children}
      </span>
      <span className="sr-only">({label})</span>
    </span>
  )
}

export { RequiredMark }
