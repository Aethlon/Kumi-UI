import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const bigNumberVariants = cva(
  "flex w-full flex-col gap-1 rounded-2xl font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "text-foreground",
      },
      size: {
        sm: "p-3",
        md: "p-4",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const bigNumberValueVariants = cva("font-dotmatrix text-foreground tabular-nums", {
  variants: {
    size: {
      sm: "text-3xl",
      md: "text-4xl sm:text-5xl",
      lg: "text-5xl sm:text-6xl",
    },
  },
  defaultVariants: { size: "md" },
})

export type BigNumberVariantProps = VariantProps<typeof bigNumberVariants>
