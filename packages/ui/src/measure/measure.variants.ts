import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: a readable line-length column. `max-width` is a layout
   property, so it snaps between sizes; consumers crossfade the copy instead
   of tweening the box (see the example's keyed content). */
export const measureVariants = cva("min-w-0", {
  variants: {
    size: {
      sm: "max-w-[34rem]",
      default: "max-w-[42rem]",
      wide: "max-w-[52rem]",
      full: "max-w-none",
    },
    align: {
      start: "mr-auto",
      center: "mx-auto",
    },
  },
  defaultVariants: { size: "default", align: "start" },
})

export type MeasureVariantProps = VariantProps<typeof measureVariants>
