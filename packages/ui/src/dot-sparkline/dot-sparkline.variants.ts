import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const dotSparklineVariants = cva(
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

/* The row of value columns. `size` only changes the horizontal gap between
   columns; the dot matrix itself stays identical at every size. */
export const dotSparklineChartVariants = cva("flex items-stretch", {
  variants: {
    size: {
      sm: "gap-[2px]",
      md: "gap-[3px]",
    },
  },
  defaultVariants: { size: "md" },
})

/* One dot-matrix cell. `tone` is the public fill choice for ordinary filled
   cells; `last` is the neon leading column and `track` is the unfilled
   remainder kept faint so the matrix stays readable. */
export const dotSparklineCellVariants = cva(
  "h-1 w-full rounded-[1px] transition-[background-color,opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        brand: "bg-brand/80",
        emerald: "bg-rx-emerald/80",
        sky: "bg-rx-sky/80",
        rose: "bg-rx-rose/80",
        last: "bg-brand shadow-[0_0_5px_var(--brand)]",
        track: "bg-foreground/10",
      },
    },
    defaultVariants: { tone: "track" },
  },
)

export type DotSparklineVariantProps = VariantProps<typeof dotSparklineVariants>
export type DotSparklineChartVariantProps = VariantProps<typeof dotSparklineChartVariants>
export type DotSparklineCellVariantProps = VariantProps<typeof dotSparklineCellVariants>
