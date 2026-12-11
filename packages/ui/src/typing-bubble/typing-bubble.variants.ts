import { cva, type VariantProps } from "class-variance-authority"

export const typingBubbleVariants = cva(
  "flex min-w-0 flex-col gap-1.5 text-sm font-normal motion-reduce:transition-none",
  {
    variants: {
      variant: { default: "", quiet: "opacity-90" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TypingBubbleVariantProps = VariantProps<typeof typingBubbleVariants>

/* Matte bubble surface: a bordered, softly-filled pill that sits above the
   stage on its own (the bare Bubble secondary fill reads flat/borderless
   on the dotted canvas). Hairline shadow token only — no stacked blur. */
export const typingBubbleSurfaceVariants = cva(
  "min-w-0 rounded-2xl border border-border/35 bg-muted/60 px-3.5 py-2.5 shadow-[var(--shadow-surface)]",
)

export type TypingBubbleSurfaceVariantProps = VariantProps<
  typeof typingBubbleSurfaceVariants
>
