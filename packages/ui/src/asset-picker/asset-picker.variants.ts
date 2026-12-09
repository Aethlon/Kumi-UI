import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte picker panel, hairline footer rule. */
export const assetPickerVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40 shadow-none",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type AssetPickerVariantProps = VariantProps<typeof assetPickerVariants>
