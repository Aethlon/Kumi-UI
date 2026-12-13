import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const parallelRunVariants = cva(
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

/* Phase pill in the header. `brand` covers planning/working/writing. */
export const parallelRunPillVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-normal",
  {
    variants: {
      tone: {
        brand: "border-brand/40 bg-brand/10 text-brand",
        done: "border-rx-emerald/40 bg-rx-emerald/10 text-rx-emerald",
        stopped: "border-rx-rose/40 bg-rx-rose/10 text-rx-rose",
        muted: "border-border/60 bg-muted/40 text-muted-foreground",
      },
    },
    defaultVariants: { tone: "brand" },
  },
)

export type ParallelRunVariantProps = VariantProps<typeof parallelRunVariants>
export type ParallelRunPillVariantProps = VariantProps<typeof parallelRunPillVariants>
