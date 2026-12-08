import * as React from "react"

import { cn } from "@kumi/utils"

/*
 * Textarea — same filled minimal surface as Input: muted fill, brand
 * caret, light weight, brand-tinted focus ring. No borders.
 */
// No wrapper (consumers target the <textarea> itself), so on focus a brand→sky gradient sweeps in via background-size under brand-foreground text, edged by a solid inset brand shadow; gradient ring + corners live on InputGroup.
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lg bg-muted/40 bg-[linear-gradient(90deg,var(--brand),color-mix(in_srgb,var(--brand)_55%,var(--rx-sky)))] [background-repeat:no-repeat] [background-size:0%_100%] px-3 py-2 text-sm font-normal caret-brand [transition:background-color_250ms_var(--ease-snappy),box-shadow_250ms_var(--ease-smooth),background-size_var(--duration-layout)_var(--ease-smooth),color_var(--duration-layout)_var(--ease-smooth)] outline-none placeholder:text-muted-foreground/80 placeholder:transition-colors placeholder:duration-200 focus-visible:placeholder:text-brand-foreground/80 hover:bg-muted/60 focus-visible:bg-muted focus-visible:[background-size:100%_100%] focus-visible:text-brand-foreground focus-visible:caret-brand-foreground focus-visible:shadow-[inset_0_0_0_1px_var(--brand),0_0_0_3px_color-mix(in_srgb,var(--brand)_18%,transparent),0_0_0_4px_color-mix(in_srgb,var(--brand)_12%,transparent)] aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:[background-size:0%_100%] aria-invalid:focus-visible:text-foreground aria-invalid:focus-visible:caret-brand aria-invalid:focus-visible:placeholder:text-muted-foreground/70 aria-invalid:focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--destructive)_32%,transparent)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
