import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte popover surface, hairline ring, no palette utilities.
   Motion (s02-menu-in/out) is applied by the popup. */
export const hintPopoverVariants = cva(
  "rounded-lg border border-border/35 bg-popover text-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "",
        tinted: "border-brand/45",
      },
      size: {
        sm: "w-64 max-w-[calc(100vw-1.5rem)] p-3",
        md: "w-72 max-w-[calc(100vw-1.5rem)] p-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type HintPopoverVariantProps = VariantProps<typeof hintPopoverVariants>
