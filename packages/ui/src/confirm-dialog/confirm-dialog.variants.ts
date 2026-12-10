import { cva, type VariantProps } from "class-variance-authority"

/* Tone drives the header media icon chip. Semantic tokens only. */
export const confirmDialogVariants = cva("", {
  variants: {
    tone: {
      destructive: "text-destructive",
      default: "text-foreground",
    },
  },
  defaultVariants: { tone: "destructive" },
})

export type ConfirmDialogVariantProps = VariantProps<
  typeof confirmDialogVariants
>
