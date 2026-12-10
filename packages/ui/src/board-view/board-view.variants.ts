import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte columns, hairline borders, no bold. */
export const boardViewVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=board-view-column]]:border-transparent [&_[data-slot=board-view-column]]:bg-transparent",
    },
    size: {
      sm: "text-xs [&_[data-slot=board-view-card]]:p-2",
      md: "text-sm",
      lg: "text-sm [&_[data-slot=board-view-card]]:p-3",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type BoardViewVariantProps = VariantProps<typeof boardViewVariants>
