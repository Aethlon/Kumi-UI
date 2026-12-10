import { cva, type VariantProps } from "class-variance-authority"

export const formGroupVariants = cva(
  "grid min-w-0 gap-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-background/85 p-4",
        quiet: "p-0",
      },
      size: {
        sm: "gap-2 p-3",
        default: "gap-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type FormGroupVariantProps = VariantProps<typeof formGroupVariants>
