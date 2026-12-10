import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: assignment surface matching the agent panel geometry. */
export const taskAssignmentVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-3.5 text-card-foreground sm:p-4",
        quiet: "rounded-2xl border border-transparent bg-transparent p-1 text-foreground",
      },
      size: {
        sm: "gap-2.5",
        default: "gap-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type TaskAssignmentVariantProps = VariantProps<typeof taskAssignmentVariants>
