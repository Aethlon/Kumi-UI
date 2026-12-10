import { cva, type VariantProps } from "class-variance-authority"

export const loginFormVariants = cva("flex w-full min-w-0 flex-col text-sm font-normal", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
  },
  defaultVariants: { variant: "default" },
})

export type LoginFormVariantProps = VariantProps<typeof loginFormVariants>
