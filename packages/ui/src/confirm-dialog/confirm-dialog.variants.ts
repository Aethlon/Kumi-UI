import { cva, type VariantProps } from "class-variance-authority"

/* Tone drives the header media icon chip. Semantic tokens only. */
export const confirmDialogVariants = cva(
  "ring-1 [&_svg]:size-[1.15rem]",
  {
    variants: {
      tone: {
        destructive: "bg-destructive/10 text-destructive ring-destructive/25",
        default: "bg-muted text-foreground ring-border/40",
      },
    },
    defaultVariants: { tone: "destructive" },
  },
)

export type ConfirmDialogVariantProps = VariantProps<
  typeof confirmDialogVariants
>
