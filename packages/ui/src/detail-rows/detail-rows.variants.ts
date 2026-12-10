import { cva, type VariantProps } from "class-variance-authority"

/* Matte card shell; size tightens cell padding through the table. */
export const detailRowsVariants = cva(
  "w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-border/25 bg-transparent",
      },
      size: {
        sm: "text-xs [&_td]:py-1.5 [&_th]:h-8",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type DetailRowsVariantProps = VariantProps<typeof detailRowsVariants>
