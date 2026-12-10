import { cva, type VariantProps } from "class-variance-authority"

export const mentionBadgeVariants = cva(
  "inline-flex min-w-0 items-center justify-center gap-1 font-dotmatrix motion-reduce:transition-none",
  {
    variants: {
      tone: {
        brand: "bg-brand/10 text-brand ring-1 ring-brand/35",
        amber: "bg-rx-amber/15 text-rx-amber ring-1 ring-rx-amber/35",
        muted: "bg-muted text-muted-foreground ring-1 ring-border/35",
      },
      size: { sm: "h-5 px-1.5 text-[0.65rem]", md: "h-6 px-2 text-xs" },
    },
    defaultVariants: { tone: "amber", size: "sm" },
  },
)

export type MentionBadgeVariantProps = VariantProps<typeof mentionBadgeVariants>
