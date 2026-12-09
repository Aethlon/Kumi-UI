import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dense matte list surface with hairline row dividers. */
export const assetListVariants = cva(
  "w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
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

export const assetListRowVariants = cva(
  "group/asset-row flex items-center gap-3 px-3 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-within:bg-muted/60 data-[selected=true]:bg-brand/10 motion-reduce:transition-none",
  {
    variants: {
      size: {
        sm: "py-2",
        default: "py-2.5",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type AssetListVariantProps = VariantProps<typeof assetListVariants>
export type AssetListRowVariantProps = VariantProps<typeof assetListRowVariants>
