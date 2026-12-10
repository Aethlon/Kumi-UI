import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dense worker row. Selection paints via data-selected so the
   same variants serve button and static rows. */
export const workerRowVariants = cva(
  "group/row flex w-full min-w-0 items-center gap-2.5 rounded-lg px-2.5 text-left font-normal [transition:background-color_200ms_var(--ease-snappy),box-shadow_200ms_var(--ease-snappy),color_200ms_var(--ease-snappy),transform_200ms_var(--ease-snappy)] motion-reduce:transition-none outline-none data-[selected=true]:bg-muted/80 data-[selected=true]:shadow-[var(--shadow-surface)] data-[selected=true]:ring-1 data-[selected=true]:ring-brand/40",
  {
    variants: {
      variant: {
        default: "hover:bg-muted/50 active:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50",
        boxed: "border border-border/35 bg-card hover:bg-muted/40 active:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50",
        quiet: "hover:bg-muted/30 active:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50",
      },
      size: {
        compact: "min-h-10 py-1.5 max-sm:min-h-11",
        default: "min-h-11 py-2",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type WorkerRowVariantProps = VariantProps<typeof workerRowVariants>
