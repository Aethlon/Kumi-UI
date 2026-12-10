import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: log search field with match count and prev/next nav. */
export const logSearchVariants = cva(
  "flex w-full min-w-0 items-center gap-1.5 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        boxed: "rounded-2xl border border-border/35 bg-card px-2.5 py-2",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type LogSearchVariantProps = VariantProps<typeof logSearchVariants>
