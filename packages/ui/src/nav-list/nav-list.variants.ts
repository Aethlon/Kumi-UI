import { cva, type VariantProps } from "class-variance-authority"

export const navListVariants = cva("m-0 list-none p-0", {
  variants: {
    orientation: {
      vertical: "flex flex-col",
      horizontal: "flex flex-row flex-wrap items-center",
    },
    size: {
      sm: "gap-0.5",
      md: "gap-1",
      lg: "gap-2",
    },
  },
  defaultVariants: { orientation: "vertical", size: "md" },
})

export type NavListVariantProps = VariantProps<typeof navListVariants>
