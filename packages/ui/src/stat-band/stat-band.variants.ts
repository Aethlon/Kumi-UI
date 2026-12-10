import { cva, type VariantProps } from "class-variance-authority"

export const statBandVariants = cva(
  "w-full min-w-0 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-y border-border/35 bg-muted/50 px-4 py-6 sm:px-6 sm:py-8",
        card: "rounded-2xl border border-border/35 bg-card px-4 py-6 shadow-[var(--shadow-surface)] sm:px-6 sm:py-8",
        cells: "border-y border-border/35 bg-background px-4 py-6 sm:px-6 sm:py-8",
        plain: "bg-transparent px-0 py-2",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type StatBandVariantProps = VariantProps<typeof statBandVariants>
