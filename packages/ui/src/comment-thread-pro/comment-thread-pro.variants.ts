import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders beyond hairlines, no bold. */
export const commentThreadProVariants = cva(
  "flex w-full max-w-md flex-col gap-4 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 p-3 text-xs",
        default: "",
        lg: "gap-5 p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CommentThreadProVariantProps = VariantProps<typeof commentThreadProVariants>
