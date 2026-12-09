import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: horizontal media rail. */
export const mediaRowVariants = cva("flex w-full min-w-0 flex-col gap-3", {
  variants: {
    variant: { default: "", quiet: "" },
    size: { sm: "", default: "" },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const mediaRowTrackVariants = cva(
  "flex gap-3 overflow-x-auto pb-1 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  {
    variants: {
      size: {
        sm: "w-[200px] sm:w-[220px]",
        default: "w-[232px] sm:w-[264px]",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type MediaRowVariantProps = VariantProps<typeof mediaRowVariants>
export type MediaRowTrackVariantProps = VariantProps<typeof mediaRowTrackVariants>
