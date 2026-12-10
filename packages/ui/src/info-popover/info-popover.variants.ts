import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte popover surface, hairline ring, no palette utilities. */
export const infoPopoverVariants = cva(
  "origin-(--transform-origin) rounded-lg border border-border/35 bg-popover text-foreground shadow-[var(--shadow-surface)] data-open:s02-menu-in data-open:[animation-duration:200ms] data-closed:s02-menu-out",
  {
    variants: {
      variant: {
        default: "",
        tinted: "border-rx-cyan/45",
      },
      size: {
        sm: "w-64 max-w-[calc(100vw-2rem)] p-3",
        md: "w-72 max-w-[calc(100vw-2rem)] p-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type InfoPopoverVariantProps = VariantProps<typeof infoPopoverVariants>
