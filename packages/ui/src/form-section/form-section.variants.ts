import { cva, type VariantProps } from "class-variance-authority"

export const formSectionVariants = cva(
  "grid min-w-0 gap-4 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-4 sm:p-5",
        quiet: "p-0",
      },
      size: {
        sm: "gap-3",
        default: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type FormSectionVariantProps = VariantProps<typeof formSectionVariants>
