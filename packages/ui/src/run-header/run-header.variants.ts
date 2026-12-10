import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: run title bar. `plain` keeps only the hairline rule so the
   header can sit flush above a detail surface. */
export const runHeaderVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-3.5 text-card-foreground sm:p-4",
        plain: "border-b border-border/35 pb-3",
        quiet: "border-b border-transparent pb-1",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type RunHeaderVariantProps = VariantProps<typeof runHeaderVariants>
