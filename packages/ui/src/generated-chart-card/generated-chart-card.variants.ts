import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte obsidian surface, hairline border, eased transitions. */
export const generatedChartCardVariants = cva(
  "w-full max-w-md rounded-2xl border border-border/35 bg-card p-4 text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40 shadow-none",
      },
      size: {
        sm: "p-3",
        default: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type GeneratedChartCardVariantProps = VariantProps<
  typeof generatedChartCardVariants
>
