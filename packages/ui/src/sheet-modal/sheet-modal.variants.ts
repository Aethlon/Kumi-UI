import { cva, type VariantProps } from "class-variance-authority"

/* Size tunes the vertical snap points (see sheet-modal.tsx) and caps the
   width of edge drawers. Semantic tokens only. */
export const sheetModalVariants = cva("", {
  variants: {
    size: {
      sm: "data-[swipe-axis=x]:max-w-xs",
      default: "data-[swipe-axis=x]:max-w-sm",
      lg: "data-[swipe-axis=x]:max-w-md",
    },
  },
  defaultVariants: { size: "default" },
})

export type SheetModalVariantProps = VariantProps<typeof sheetModalVariants>
