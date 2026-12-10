import { cva, type VariantProps } from "class-variance-authority"

export const navDividerVariants = cva("flex w-full items-center", {
  variants: {
    size: {
      sm: "gap-2",
      md: "gap-3",
    },
  },
  defaultVariants: { size: "md" },
})

export type NavDividerVariantProps = VariantProps<typeof navDividerVariants>
