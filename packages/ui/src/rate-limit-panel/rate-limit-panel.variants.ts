import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte panel, one hairline, no palette utilities. */
export const rateLimitPanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type RateLimitPanelVariantProps = VariantProps<typeof rateLimitPanelVariants>
