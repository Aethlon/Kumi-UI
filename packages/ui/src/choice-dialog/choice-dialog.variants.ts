import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the dialog surface; option styles the radio rows. */
export const choiceDialogVariants = cva("", {
  variants: {
    size: {
      sm: "sm:max-w-xs",
      default: "sm:max-w-sm",
      lg: "sm:max-w-md",
    },
  },
  defaultVariants: { size: "default" },
})

export const choiceDialogOptionVariants = cva(
  "flex min-h-11 cursor-pointer items-start gap-2.5 rounded-lg border border-border/35 bg-background px-3 py-2.5 text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-within:ring-3 focus-within:ring-ring/50 has-checked:border-border has-checked:bg-accent/60 has-disabled:cursor-not-allowed has-disabled:opacity-50",
  {
    variants: {
      tone: {
        default: "text-foreground",
        muted: "text-muted-foreground",
      },
    },
    defaultVariants: { tone: "default" },
  }
)

export type ChoiceDialogVariantProps = VariantProps<
  typeof choiceDialogVariants
>
export type ChoiceDialogOptionVariantProps = VariantProps<
  typeof choiceDialogOptionVariants
>
