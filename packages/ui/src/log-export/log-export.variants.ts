import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: copy/download action pair for a log payload. */
export const logExportVariants = cva(
  "inline-flex flex-wrap items-center gap-2 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        boxed: "rounded-2xl border border-border/35 bg-card px-3 py-2.5",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type LogExportVariantProps = VariantProps<typeof logExportVariants>
