import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

/*
 * Input — filled minimal surface. No border box: a soft muted fill that
 * lifts on hover and focus, a brand caret, and a brand-tinted focus ring. Font
 * stays light; placeholder sits one step quieter.
 */
// No wrapper (consumers target the <input> itself), so on focus a brand→sky gradient sweeps in via background-size under brand-foreground text, edged by a solid inset brand shadow; gradient ring + corners live on InputGroup.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-lg bg-muted/40 bg-[linear-gradient(90deg,var(--brand),color-mix(in_srgb,var(--brand)_55%,var(--rx-sky)))] [background-repeat:no-repeat] [background-size:0%_100%] px-3 py-1 text-sm font-normal caret-brand [transition:background-color_250ms_var(--ease-snappy),box-shadow_250ms_var(--ease-smooth),background-size_var(--duration-layout)_var(--ease-smooth),color_var(--duration-layout)_var(--ease-smooth)] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-normal file:text-foreground placeholder:text-muted-foreground/80 placeholder:transition-colors placeholder:duration-200 focus-visible:placeholder:text-brand-foreground/80 hover:bg-muted/60 focus-visible:bg-muted focus-visible:[background-size:100%_100%] focus-visible:text-brand-foreground focus-visible:caret-brand-foreground focus-visible:shadow-[inset_0_0_0_1px_var(--brand),0_0_0_3px_color-mix(in_srgb,var(--brand)_18%,transparent),0_0_0_4px_color-mix(in_srgb,var(--brand)_12%,transparent)] aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:[background-size:0%_100%] aria-invalid:focus-visible:text-foreground aria-invalid:focus-visible:caret-brand aria-invalid:focus-visible:placeholder:text-muted-foreground/70 aria-invalid:focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--destructive)_32%,transparent)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
