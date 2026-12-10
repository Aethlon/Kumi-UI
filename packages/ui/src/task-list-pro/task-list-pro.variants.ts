import { cva, type VariantProps } from "class-variance-authority"

export const taskListProVariants = cva("flex w-full min-w-0 flex-col gap-2 text-foreground", {
  variants: {
    variant: {
      card: "rounded-2xl border border-border/35 bg-card p-3",
      plain: "p-0",
    },
  },
  defaultVariants: { variant: "card" },
})

export type TaskListProVariantProps = VariantProps<typeof taskListProVariants>

/** Priority signal: icon + word always pair together, never color alone. */
export const taskPriorityVariants = cva(
  "inline-flex shrink-0 items-center gap-1 font-dotmatrix text-[0.65rem] tracking-wide uppercase",
  {
    variants: {
      priority: {
        low: "text-muted-foreground",
        normal: "text-muted-foreground",
        high: "text-rx-amber",
        urgent: "text-rx-rose",
      },
    },
    defaultVariants: { priority: "normal" },
  },
)

export type TaskPriorityVariantProps = VariantProps<typeof taskPriorityVariants>
