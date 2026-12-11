import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn } from "@kumi/utils"
import { CheckIcon } from "@kumi/icons"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 touch-manipulation items-center justify-center rounded-[4px] border border-border bg-transparent [transition:background-color_150ms_var(--ease-snappy),border-color_150ms_var(--ease-snappy),color_150ms_var(--ease-snappy),scale_150ms_var(--ease-snappy)] outline-none motion-reduce:transition-none group-has-disabled/field:opacity-50 after:absolute after:-inset-3.5 hover:border-foreground/60 data-checked:hover:border-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-checked:border-foreground data-checked:bg-foreground data-checked:text-background active:scale-[0.98] disabled:active:scale-100",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon className="s02-check-pop" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
