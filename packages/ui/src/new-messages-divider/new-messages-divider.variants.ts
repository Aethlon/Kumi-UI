import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte pill surface, hairline rules, no palette utilities. */
export const newMessagesDividerVariants = cva(
  "flex w-full min-w-0 items-center gap-3 py-1",
  {
    variants: {
      variant: {
        default: "",
        quiet: "",
      },
      size: {
        sm: "[&_[data-slot=new-messages-divider-pill]]:px-2 [&_[data-slot=new-messages-divider-pill]]:py-0.5 [&_[data-slot=new-messages-divider-pill]]:text-[0.6rem]",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const newMessagesDividerPillVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-dotmatrix text-[0.65rem] tracking-wider uppercase tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-muted/50 text-rx-amber",
        quiet: "border-transparent bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type NewMessagesDividerVariantProps = VariantProps<typeof newMessagesDividerVariants>
export type NewMessagesDividerPillVariantProps = VariantProps<typeof newMessagesDividerPillVariants>
