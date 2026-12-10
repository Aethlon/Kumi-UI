import { cva, type VariantProps } from "class-variance-authority"

/* Clip-based sr-only treatment. `focusable` reveals the element when focused. */
export const visuallyHiddenVariants = cva(
  "absolute h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 text-sm font-normal [clip:rect(0,0,0,0)] [clip-path:inset(50%)]",
  {
    variants: {
      variant: {
        default: "",
        focusable:
          "focus:absolute focus:z-50 focus:inline-flex focus:min-h-11 focus:h-auto focus:w-auto focus:items-center focus:overflow-visible focus:whitespace-normal focus:rounded-md focus:border focus:border-border focus:bg-background focus:px-3 focus:py-2 focus:text-foreground focus:shadow-[var(--shadow-surface)] focus:[clip:auto] focus:[clip-path:none] focus-visible:ring-3 focus-visible:ring-ring/50 focus:[animation:s02-pop-in_var(--duration-overlay-in)_var(--ease-smooth)_both]",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type VisuallyHiddenVariantProps = VariantProps<typeof visuallyHiddenVariants>
