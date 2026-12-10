import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the sheet max height for bottom/top sheets. */
export const sheetModalVariants = cva("", {
  variants: {
    size: {
      sm: "max-h-[60dvh]",
      default: "max-h-[85dvh]",
      lg: "max-h-[92dvh]",
    },
  },
  defaultVariants: { size: "default" },
})

export type SheetModalVariantProps = VariantProps<typeof sheetModalVariants>
