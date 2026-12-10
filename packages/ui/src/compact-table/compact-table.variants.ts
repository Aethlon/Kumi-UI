import { cva, type VariantProps } from "class-variance-authority"

/* Dense preset: tight cells and small type, always. */
export const compactTableVariants = cva(
  "w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card text-foreground [&_td]:py-1.5 [&_th]:h-8",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-border/25 bg-transparent",
      },
      size: {
        sm: "text-xs",
        md: "text-sm [&_td]:py-2",
      },
    },
    defaultVariants: { variant: "default", size: "sm" },
  },
)

export type CompactTableVariantProps = VariantProps<typeof compactTableVariants>
