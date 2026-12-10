import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: layout shell for the composed Button pair. */
export const prevNextVariants = cva("flex w-full max-w-full items-center justify-between gap-3 font-normal", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=button]]:border-transparent",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type PrevNextVariantProps = VariantProps<typeof prevNextVariants>
