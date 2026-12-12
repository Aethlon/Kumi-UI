import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const latencyStripVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-6 shadow-[var(--shadow-surface)] sm:p-7",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-4 text-sm",
        md: "gap-5 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* Plot area height per density; columns bottom-align their dot stacks inside it. */
export const latencyStripTrackVariants = cva("relative w-full", {
  variants: {
    size: {
      sm: "h-20",
      md: "h-24",
    },
  },
  defaultVariants: { size: "md" },
})

/* One dot cell. `tone` is internal per-threshold styling — the `*-peak` tones add
   a glow to the top dot of a peak (or rose) column. */
export const latencyStripCellVariants = cva(
  "h-1 w-full rounded-[1px] transition-[background-color,opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        fast: "bg-rx-emerald",
        sky: "bg-rx-sky",
        amber: "bg-rx-amber",
        rose: "bg-rx-rose",
        "fast-peak": "bg-rx-emerald shadow-[0_0_6px_var(--rx-emerald)]",
        "sky-peak": "bg-rx-sky shadow-[0_0_6px_var(--rx-sky)]",
        "amber-peak": "bg-rx-amber shadow-[0_0_6px_var(--rx-amber)]",
        "rose-peak": "bg-rx-rose shadow-[0_0_6px_var(--rx-rose)]",
      },
    },
    defaultVariants: { tone: "fast" },
  },
)

export type LatencyStripVariantProps = VariantProps<typeof latencyStripVariants>
export type LatencyStripTrackVariantProps = VariantProps<typeof latencyStripTrackVariants>
export type LatencyStripCellVariantProps = VariantProps<typeof latencyStripCellVariants>
