import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte pill surface, hairline rules, no palette utilities. */
export const dateDividerVariants = cva("flex w-full min-w-0 items-center gap-3 py-1 motion-safe:s02-dialog-in", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "[&_[data-slot=date-divider-pill]]:px-2 [&_[data-slot=date-divider-pill]]:py-0.5 [&_[data-slot=date-divider-pill]]:text-[0.6rem]",
      md: "",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export const dateDividerPillVariants = cva(
  "inline-flex max-w-full min-w-0 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-dotmatrix text-[0.65rem] tracking-wider uppercase tabular-nums [overflow-wrap:anywhere]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-muted/50 text-muted-foreground",
        quiet: "border-transparent bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type DateDividerVariantProps = VariantProps<typeof dateDividerVariants>
export type DateDividerPillVariantProps = VariantProps<typeof dateDividerPillVariants>
