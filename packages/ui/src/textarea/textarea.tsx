import * as React from "react"

import { cn } from "@kumi/utils"

/*
 * Textarea — same filled matte ash surface as Input: muted fill, crisp
 * luminance halo on focus, light weight. No heavy borders or color gradients.
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full overscroll-contain rounded-lg bg-muted/45 px-3 py-2 text-sm font-normal text-foreground caret-foreground [transition:background-color_200ms_var(--ease-snappy),box-shadow_220ms_var(--ease-smooth),color_200ms_var(--ease-snappy)] outline-none motion-reduce:transition-none placeholder:text-muted-foreground/75 placeholder:transition-opacity placeholder:duration-200 hover:bg-muted/65 focus-visible:bg-card focus-visible:placeholder:text-muted-foreground/55 focus-visible:shadow-[inset_0_1px_0_0_rgb(255_255_255_/_5%),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent),0_0_0_4px_color-mix(in_srgb,var(--foreground)_6%,transparent)] focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:ring-2 aria-invalid:ring-destructive/40 aria-invalid:focus-visible:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_45%,transparent),0_0_0_4px_color-mix(in_srgb,var(--foreground)_10%,transparent)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
