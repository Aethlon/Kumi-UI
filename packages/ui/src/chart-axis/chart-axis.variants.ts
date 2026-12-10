import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline axis stroke comes from the border var in the SVG. */
export const chartAxisVariants = cva("w-full min-w-0 font-normal", {
  variants: {
    variant: {
      default: "text-muted-foreground",
      quiet: "text-muted-foreground/70",
    },
    size: {
      sm: "h-7",
      md: "h-9",
      lg: "h-11",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ChartAxisVariantProps = VariantProps<typeof chartAxisVariants>
