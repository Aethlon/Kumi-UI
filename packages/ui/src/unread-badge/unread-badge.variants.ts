import { cva, type VariantProps } from "class-variance-authority"

export const unreadBadgeVariants = cva(
  "inline-flex min-w-0 items-center justify-center font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        brand: "bg-brand text-brand-foreground",
        destructive: "bg-muted text-destructive ring-1 ring-border/35",
        muted: "bg-muted text-muted-foreground ring-1 ring-border/35",
      },
      size: { sm: "h-5 min-w-5 px-1.5 text-[0.65rem]", md: "h-6 min-w-6 px-2 text-xs" },
      shape: { pill: "rounded-full", dot: "size-2 min-w-0 rounded-full p-0" },
    },
    defaultVariants: { tone: "brand", size: "sm", shape: "pill" },
  },
)

export type UnreadBadgeVariantProps = VariantProps<typeof unreadBadgeVariants>
