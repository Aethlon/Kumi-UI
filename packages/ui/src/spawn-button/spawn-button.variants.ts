import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const spawnButtonVariants = cva("font-normal", {
  variants: {
    variant: {
      default: "",
      outline: "",
      ghost: "",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type SpawnButtonVariantProps = VariantProps<typeof spawnButtonVariants>
