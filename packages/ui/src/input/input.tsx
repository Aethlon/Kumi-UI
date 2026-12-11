import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@kumi/utils"

/*
 * Input — filled matte ash surface. No hard border box: a soft muted fill that
 * lifts cleanly on hover and settles onto an elevated ash surface with a subtle
 * hairline luminance halo on focus.
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "min-h-11 sm:min-h-9 w-full min-w-0 touch-manipulation rounded-lg bg-muted/45 px-3 py-1.5 text-sm font-normal text-foreground caret-foreground [transition:background-color_200ms_var(--ease-snappy),box-shadow_220ms_var(--ease-smooth),color_200ms_var(--ease-snappy)] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-normal file:text-foreground placeholder:text-muted-foreground/75 placeholder:transition-opacity placeholder:duration-200 hover:bg-muted/65 focus-visible:bg-card focus-visible:placeholder:text-muted-foreground/55 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:shadow-[inset_0_1px_0_0_rgb(255_255_255_/_5%),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)] motion-reduce:transition-none aria-invalid:ring-2 aria-invalid:ring-foreground/25 aria-invalid:focus-visible:ring-destructive/40 aria-invalid:focus-visible:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_45%,transparent)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
