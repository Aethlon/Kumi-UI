import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Matte panel, hairline ring. */
export const confidenceChartVariants = cva(
  "flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/25 bg-transparent shadow-none",
      },
      size: {
        sm: "p-3",
        md: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ConfidenceChartVariantProps = VariantProps<typeof confidenceChartVariants>
