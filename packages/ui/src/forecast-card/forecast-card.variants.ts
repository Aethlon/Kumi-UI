import { cva, type VariantProps } from "class-variance-authority"

export const forecastCardVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-card-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        accent: "border-brand/40",
        quiet: "border-border/25 bg-background",
      },
      density: {
        comfortable: "",
        compact: "gap-2 p-3",
      },
    },
    defaultVariants: { variant: "default", density: "comfortable" },
  },
)

export type ForecastCardVariantProps = VariantProps<typeof forecastCardVariants>
