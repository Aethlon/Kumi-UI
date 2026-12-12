import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities. */
export const statusMatrixVariants = cva(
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

/* One uptime cell. `tone` mirrors StatusCellState: operational, degraded,
   down, or no data for the period. */
export const statusMatrixCellVariants = cva(
  "h-2.5 flex-1 rounded-[3px] transition-[background-color,opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        ok: "bg-rx-emerald/80",
        degraded: "bg-rx-amber",
        down: "bg-rx-rose",
        nodata: "bg-foreground/10",
      },
    },
    defaultVariants: { tone: "nodata" },
  },
)

/* Legend swatch in the same tone as its cell state. */
export const statusMatrixLegendDotVariants = cva("h-2.5 w-2.5 shrink-0 rounded-[3px]", {
  variants: {
    tone: {
      ok: "bg-rx-emerald/80",
      degraded: "bg-rx-amber",
      down: "bg-rx-rose",
      nodata: "bg-foreground/10",
    },
  },
  defaultVariants: { tone: "nodata" },
})

export type StatusMatrixVariantProps = VariantProps<typeof statusMatrixVariants>
export type StatusMatrixCellVariantProps = VariantProps<typeof statusMatrixCellVariants>
export type StatusMatrixLegendDotVariantProps = VariantProps<typeof statusMatrixLegendDotVariants>
