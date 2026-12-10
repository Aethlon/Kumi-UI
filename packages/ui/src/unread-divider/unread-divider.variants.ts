import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline rules either side of the unread pill. */
export const unreadDividerVariants = cva(
  "group/unread-divider flex w-full min-w-0 items-center gap-3 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
      },
      size: {
        sm: "text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const unreadDividerLineVariants = cva("h-px min-w-0 flex-1", {
  variants: {
    variant: {
      default: "bg-brand/40",
      quiet: "bg-border/35",
    },
  },
  defaultVariants: { variant: "default" },
})

export type UnreadDividerVariantProps = VariantProps<typeof unreadDividerVariants>
export type UnreadDividerLineVariantProps = VariantProps<typeof unreadDividerLineVariants>
