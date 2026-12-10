import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dispatch controls surface, matching AgentSurface geometry. */
export const taskDispatcherVariants = cva(
  "flex w-full min-w-0 flex-col gap-3.5 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-3.5 text-card-foreground sm:p-4",
        quiet: "rounded-2xl border border-transparent bg-transparent p-1 text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type TaskDispatcherVariantProps = VariantProps<typeof taskDispatcherVariants>
