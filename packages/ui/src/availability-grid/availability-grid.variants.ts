import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const availabilityGridVariants = cva(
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

/* Segment strip. `size` sets strip height only: sm is the compact card,
   md is the full-height strip from the reference card. */
export const availabilityGridStripVariants = cva("flex gap-[2px]", {
  variants: {
    size: {
      sm: "h-10",
      md: "h-14",
    },
  },
  defaultVariants: { size: "md" },
})

/* One check segment. `tone` mirrors AvailabilitySegmentState: operational
   grey, failed rose, degraded lighter rose, or no data. */
export const availabilityGridSegmentVariants = cva(
  "min-w-0 flex-1 rounded-[2px] transition-[filter,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        ok: "bg-foreground/25",
        failed: "bg-rx-rose",
        degraded: "bg-rx-rose/50",
        nodata: "bg-foreground/10",
      },
    },
    defaultVariants: { tone: "nodata" },
  },
)

export type AvailabilityGridVariantProps = VariantProps<typeof availabilityGridVariants>
export type AvailabilityGridStripVariantProps = VariantProps<typeof availabilityGridStripVariants>
export type AvailabilityGridSegmentVariantProps = VariantProps<
  typeof availabilityGridSegmentVariants
>
