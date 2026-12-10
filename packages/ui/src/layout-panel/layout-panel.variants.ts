import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: a page-level content panel in normal flow. `rounded-2xl`
   because it is a top-level page card (FramePanel is `rounded-lg` so it
   can nest inside a frame). The header row is padded in-flow copy - no
   strip fill or rule - unlike the FrameHeader instrument strip. */
export const layoutPanelVariants = cva(
  "flex min-w-0 flex-col overflow-hidden rounded-2xl border text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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

export const layoutPanelHeaderVariants = cva("flex min-w-0 items-start justify-between gap-3", {
  variants: {
    size: {
      sm: "px-3 pt-3",
      default: "px-4 pt-4",
      lg: "px-4 pt-4 sm:px-5 sm:pt-5",
    },
  },
  defaultVariants: { size: "default" },
})

export const layoutPanelFooterVariants = cva(
  "flex min-w-0 items-center justify-between gap-3 border-t border-border/35",
  {
    variants: {
      size: {
        sm: "px-3 py-2.5",
        default: "px-4 py-3",
        lg: "px-4 py-3.5 sm:px-5 sm:py-4",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export const layoutPanelBodyVariants = cva("flex min-w-0 flex-1 flex-col", {
  variants: {
    size: {
      sm: "gap-2.5 p-3",
      default: "gap-3 p-4",
      lg: "gap-4 p-5",
    },
  },
  defaultVariants: { size: "default" },
})

export type LayoutPanelVariantProps = VariantProps<typeof layoutPanelVariants>
export type LayoutPanelSizeVariantProps = VariantProps<typeof layoutPanelBodyVariants>
