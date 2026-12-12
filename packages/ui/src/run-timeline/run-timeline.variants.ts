import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const runTimelineVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-4 shadow-[var(--shadow-surface)] sm:p-5",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-3 text-sm",
        md: "gap-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* Status pill in the header. */
export const runTimelinePillVariants = cva(
  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-dotmatrix text-[0.65rem] tracking-wide uppercase",
  {
    variants: {
      tone: {
        running: "border-brand/40 bg-brand/15 text-brand",
        done: "border-rx-emerald/40 bg-rx-emerald/15 text-rx-emerald",
        stopped: "border-rx-rose/40 bg-rx-rose/15 text-rx-rose",
        idle: "border-border/60 bg-muted/40 text-muted-foreground",
      },
    },
    defaultVariants: { tone: "idle" },
  },
)

export type RunTimelineVariantProps = VariantProps<typeof runTimelineVariants>
export type RunTimelinePillVariantProps = VariantProps<typeof runTimelinePillVariants>
