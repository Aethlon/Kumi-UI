import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte header panel and tonal fallbacks for the member stack. */
export const groupChatVariants = cva(
  "flex w-full min-w-0 flex-col gap-2 rounded-2xl border border-border/35 bg-card p-3 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const groupChatFallbackVariants = cva(
  "font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        brand: "bg-brand/15 text-brand",
        emerald: "bg-rx-emerald/15 text-rx-emerald",
        amber: "bg-rx-amber/15 text-rx-amber",
        rose: "bg-rx-rose/15 text-rx-rose",
        sky: "bg-rx-sky/15 text-rx-sky",
        violet: "bg-rx-violet/15 text-rx-violet",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
)

export type GroupChatVariantProps = VariantProps<typeof groupChatVariants>
export type GroupChatFallbackVariantProps = VariantProps<typeof groupChatFallbackVariants>
