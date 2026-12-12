import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const batchProgressVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-6 shadow-[var(--shadow-surface)] sm:p-7",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-5 text-sm",
        md: "gap-6 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* One dot-matrix cell. `tone` is internal per-status styling — `track` is the
   unfilled remainder, the rest are filled states. */
export const batchProgressCellVariants = cva(
  "h-1 w-full rounded-[1px] transition-[background-color,opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        running: "bg-brand shadow-[0_0_5px_var(--brand)]",
        "running-front": "bg-foreground shadow-[0_0_6px_var(--brand)]",
        done: "bg-rx-emerald",
        failed: "bg-rx-rose",
        idle: "bg-rx-sky/70",
        track: "bg-foreground/10",
      },
    },
    defaultVariants: { tone: "track" },
  },
)

export type BatchProgressVariantProps = VariantProps<typeof batchProgressVariants>
export type BatchProgressCellVariantProps = VariantProps<typeof batchProgressCellVariants>
