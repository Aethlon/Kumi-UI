import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline rules and matte fallback tones for participants. */
export const threadDividerVariants = cva(
  "group/thread-divider flex w-full min-w-0 items-center gap-3 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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

export const threadDividerLineVariants = cva("h-px min-w-0 flex-1 bg-border/35", {
  variants: { variant: { default: "", quiet: "bg-border/25" } },
  defaultVariants: { variant: "default" },
})

export const threadDividerFallbackVariants = cva(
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

export type ThreadDividerVariantProps = VariantProps<typeof threadDividerVariants>
export type ThreadDividerLineVariantProps = VariantProps<typeof threadDividerLineVariants>
export type ThreadDividerFallbackVariantProps = VariantProps<typeof threadDividerFallbackVariants>
