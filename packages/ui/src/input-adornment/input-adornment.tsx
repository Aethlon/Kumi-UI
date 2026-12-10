import { cn } from "@kumi/utils"

import type { InputAdornmentProps } from "./input-adornment.types"
import {
  inputAdornmentSlotVariants,
  inputAdornmentVariants,
  type InputAdornmentVariantProps,
} from "./input-adornment.variants"

function InputAdornment({
  className,
  size,
  tone,
  start,
  end,
  children,
  ...props
}: InputAdornmentProps & InputAdornmentVariantProps) {
  return (
    <div
      data-slot="input-adornment"
      className={cn(inputAdornmentVariants({ size, tone }), className)}
      {...props}
    >
      {start ? (
        <span data-slot="input-adornment-start" className={inputAdornmentSlotVariants({ position: "start" })}>
          {start}
        </span>
      ) : null}
      {children}
      {end ? (
        <span data-slot="input-adornment-end" className={inputAdornmentSlotVariants({ position: "end" })}>
          {end}
        </span>
      ) : null}
    </div>
  )
}

export { InputAdornment }
