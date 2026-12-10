import { cva, type VariantProps } from "class-variance-authority"

export const handoffTimelineVariants = cva("flex w-full min-w-0 flex-col gap-3 text-foreground", {
  variants: {
    variant: {
      card: "rounded-2xl border border-border/35 bg-card p-4",
      plain: "p-0",
    },
  },
  defaultVariants: { variant: "card" },
})

export type HandoffTimelineVariantProps = VariantProps<typeof handoffTimelineVariants>
