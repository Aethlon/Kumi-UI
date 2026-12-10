import { cva, type VariantProps } from "class-variance-authority"

export const navGroupVariants = cva("min-w-0", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "[&_[data-slot=nav-group-trigger]]:px-2 [&_[data-slot=nav-group-content]]:pt-1",
      md: "[&_[data-slot=nav-group-trigger]]:px-2.5 [&_[data-slot=nav-group-content]]:pt-1.5",
      lg: "[&_[data-slot=nav-group-trigger]]:px-3 [&_[data-slot=nav-group-content]]:pt-2",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type NavGroupVariantProps = VariantProps<typeof navGroupVariants>
