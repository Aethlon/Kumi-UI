import { cva, type VariantProps } from "class-variance-authority"

export const uploadProgressVariants = cva(
  "grid min-w-0 gap-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&_[data-slot=progress-track]]:h-1.5",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-4",
        quiet: "rounded-lg bg-muted/50 p-3",
      },
      size: {
        sm: "gap-2 p-3",
        default: "gap-3 p-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type UploadProgressVariantProps = VariantProps<typeof uploadProgressVariants>
