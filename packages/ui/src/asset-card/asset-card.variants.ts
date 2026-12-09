import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline border, brand selected ring. */
export const assetCardVariants = cva(
  "group/asset-card overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-safe:hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)] focus-within:ring-3 focus-within:ring-ring/50 data-[selected=true]:border-brand/60 data-[selected=true]:ring-2 data-[selected=true]:ring-brand/70 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40 shadow-none hover:shadow-none",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type AssetCardVariantProps = VariantProps<typeof assetCardVariants>
