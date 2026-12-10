import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: centered sentinel zone, matte button handled by Button. */
export const infiniteNavVariants = cva(
  "flex w-full max-w-full flex-col items-center gap-2 font-normal",
  {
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
  },
)

export type InfiniteNavVariantProps = VariantProps<typeof infiniteNavVariants>
