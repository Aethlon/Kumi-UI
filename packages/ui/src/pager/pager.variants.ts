import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: layout shell for the composed Pagination primitive. */
export const pagerVariants = cva("flex w-full max-w-full items-center justify-center gap-3 font-normal", {
  variants: {
    variant: {
      default: "",
      quiet: "justify-start",
    },
    size: {
      sm: "gap-2 text-xs",
      md: "gap-3 text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type PagerVariantProps = VariantProps<typeof pagerVariants>
