import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: responsive media columns. */
export const mediaGridVariants = cva("flex w-full min-w-0 flex-col gap-3", {
  variants: {
    variant: { default: "", quiet: "" },
    size: { sm: "", default: "", lg: "" },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const mediaGridColumnsVariants = cva("grid gap-4", {
  variants: {
    size: {
      sm: "grid-cols-1 min-[480px]:grid-cols-2",
      default: "grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3",
      lg: "grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    },
  },
  defaultVariants: { size: "default" },
})

export type MediaGridVariantProps = VariantProps<typeof mediaGridVariants>
export type MediaGridColumnsVariantProps = VariantProps<typeof mediaGridColumnsVariants>
