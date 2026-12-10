import { cva, type VariantProps } from "class-variance-authority"

export const directionVariants = cva("block min-w-0", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
  },
  defaultVariants: { variant: "default" },
})

export type DirectionVariantProps = VariantProps<typeof directionVariants>
