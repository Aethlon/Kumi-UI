import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const quotaMeterVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-6 shadow-[var(--shadow-surface)] sm:p-7",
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

/* One segment cell. `tone` follows the used/limit ratio — `track` is the
   unfilled remainder, the rest are the healthy/warning/critical fills. */
export const quotaMeterSegmentVariants = cva(
  "h-1 flex-1 rounded-[1px] transition-[background-color,opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        healthy: "bg-brand shadow-[0_0_5px_var(--brand)]",
        warning: "bg-rx-amber",
        critical: "bg-rx-rose",
        track: "bg-foreground/10",
      },
    },
    defaultVariants: { tone: "track" },
  },
)

export type QuotaMeterVariantProps = VariantProps<typeof quotaMeterVariants>
export type QuotaMeterSegmentVariantProps = VariantProps<typeof quotaMeterSegmentVariants>
