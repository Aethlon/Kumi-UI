import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: responsive asset columns on a quiet matte surface. */
export const assetGridVariants = cva("flex w-full min-w-0 flex-col gap-3", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "",
      default: "",
      lg: "",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const assetGridColumnsVariants = cva("grid gap-3 sm:gap-4", {
  variants: {
    size: {
      sm: "grid-cols-2 sm:grid-cols-3",
      default: "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
      lg: "grid-cols-2 md:grid-cols-3 xl:grid-cols-5",
    },
  },
  defaultVariants: { size: "default" },
})

export type AssetGridVariantProps = VariantProps<typeof assetGridVariants>
export type AssetGridColumnsVariantProps = VariantProps<typeof assetGridColumnsVariants>
