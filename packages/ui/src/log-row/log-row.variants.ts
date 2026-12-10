import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: one log line. The level variant tints the level label;
   variant switches the hover wash for rows inside dense lists. */
export const logRowVariants = cva(
  "flex items-baseline gap-2.5 rounded-lg px-2 py-1 font-normal transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "hover:bg-accent/60",
        quiet: "hover:bg-transparent",
      },
      level: {
        debug: "",
        info: "",
        success: "",
        warn: "",
        error: "",
      },
    },
    defaultVariants: { variant: "default", level: "info" },
  },
)

export const logRowLevelVariants = cva(
  "inline-flex w-14 shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-wide uppercase",
  {
    variants: {
      level: {
        debug: "text-muted-foreground/70",
        info: "text-rx-sky",
        success: "text-rx-emerald",
        warn: "text-rx-amber",
        error: "text-rx-rose",
      },
    },
    defaultVariants: { level: "info" },
  },
)

export type LogRowVariantProps = VariantProps<typeof logRowVariants>
export type LogRowLevelVariantProps = VariantProps<typeof logRowLevelVariants>
