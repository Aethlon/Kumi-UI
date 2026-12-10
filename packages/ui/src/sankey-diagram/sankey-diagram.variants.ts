import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline border, no palette utilities. */
export const sankeyDiagramVariants = cva(
  "flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "p-3",
        md: "",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SankeyDiagramVariantProps = VariantProps<typeof sankeyDiagramVariants>
