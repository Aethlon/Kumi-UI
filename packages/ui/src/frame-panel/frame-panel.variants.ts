import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: inner instrument panel. Smaller radius than FrameLayout
   (`rounded-lg`) because panels nest inside frames; hairline `/35` outline. */
export const framePanelVariants = cva(
  "flex min-w-0 flex-col overflow-hidden rounded-lg border text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-border/25 bg-background",
        muted: "border-border/35 bg-muted/40",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const framePanelBodyVariants = cva("flex min-w-0 flex-1 flex-col", {
  variants: {
    size: {
      sm: "gap-2.5 p-3",
      default: "gap-3 p-4",
      lg: "gap-4 p-5",
    },
  },
  defaultVariants: { size: "default" },
})

export type FramePanelVariantProps = VariantProps<typeof framePanelVariants>
export type FramePanelBodyVariantProps = VariantProps<typeof framePanelBodyVariants>
