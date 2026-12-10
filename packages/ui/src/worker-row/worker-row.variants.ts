import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dense worker row. Selection paints via data-selected so the
   same variants serve button and static rows. */
export const workerRowVariants = cva(
  "group/row flex w-full min-w-0 items-center gap-2.5 rounded-lg px-2.5 text-left font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none data-[selected=true]:bg-muted/80 data-[selected=true]:shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50",
        boxed: "border border-border/35 bg-card hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50",
        quiet: "focus-visible:ring-3 focus-visible:ring-ring/50",
      },
      size: {
        compact: "min-h-10 py-1.5",
        default: "min-h-11 py-2",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type WorkerRowVariantProps = VariantProps<typeof workerRowVariants>
