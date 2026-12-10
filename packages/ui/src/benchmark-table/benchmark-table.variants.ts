import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte panel, one hairline, no palette utilities. */
export const benchmarkTableVariants = cva(
  "flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal text-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-3 text-xs",
        md: "",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type BenchmarkTableVariantProps = VariantProps<typeof benchmarkTableVariants>
