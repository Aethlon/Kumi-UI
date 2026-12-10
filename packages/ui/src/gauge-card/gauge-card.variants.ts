import { cva, type VariantProps } from "class-variance-authority"

/* Matte card shell wrapping the shared Gauge arc. */
export const gaugeCardVariants = cva(
  "flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "max-w-60 p-3",
        md: "",
        lg: "max-w-sm p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type GaugeCardVariantProps = VariantProps<typeof gaugeCardVariants>
