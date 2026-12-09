import { cva, type VariantProps } from "class-variance-authority"

export const latticeLoaderVariants = cva(
  "inline-flex items-center gap-3 font-normal text-foreground",
  {
    variants: {
      size: {
        sm: "gap-2 text-xs",
        md: "gap-3 text-sm",
        lg: "gap-4 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
)

export const latticeDotShapeVariants = cva("", {
  variants: {
    shape: {
      circle: "rounded-full",
      rounded: "rounded-[2px]",
      square: "rounded-none",
    },
  },
  defaultVariants: {
    shape: "rounded",
  },
})

export type LatticeLoaderVariants = VariantProps<typeof latticeLoaderVariants>
