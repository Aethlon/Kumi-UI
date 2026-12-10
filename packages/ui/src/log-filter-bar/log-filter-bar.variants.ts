import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: wrapping level-chip strip with an optional search field. */
export const logFilterBarVariants = cva(
  "flex w-full min-w-0 flex-wrap items-center gap-2 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card px-3 py-2.5",
        flush: "bg-transparent",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type LogFilterBarVariantProps = VariantProps<typeof logFilterBarVariants>
