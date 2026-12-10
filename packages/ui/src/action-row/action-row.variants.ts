import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: labelled action strip. Unlike ButtonRow (children only),
   ActionRow owns a muted leading slot opposite the actions and a hairline
   top rule by default; it stacks vertically on narrow viewports. */
export const actionRowVariants = cva(
  "flex w-full min-w-0 flex-col gap-2.5 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none pointer-coarse:[&_[data-slot=button]]:min-h-11 sm:flex-row sm:items-center",
  {
    variants: {
      variant: {
        default: "border-t border-border/35 pt-3",
        quiet: "border-t border-transparent pt-1",
        boxed: "rounded-lg border border-border/35 bg-card px-3 py-2.5",
      },
      align: {
        between: "sm:justify-between",
        start: "sm:justify-start",
        end: "sm:justify-end",
      },
    },
    defaultVariants: { variant: "default", align: "between" },
  },
)

export type ActionRowVariantProps = VariantProps<typeof actionRowVariants>
