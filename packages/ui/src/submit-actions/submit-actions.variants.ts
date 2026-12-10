import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const submitActionsVariants = cva(
  "flex w-full max-w-full flex-wrap items-center gap-2 font-normal text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-border/35 bg-card px-3 py-2.5",
        quiet: "border border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
      align: {
        start: "justify-start",
        end: "justify-end",
        between: "justify-between",
      },
    },
    defaultVariants: { variant: "default", size: "md", align: "end" },
  },
)

export type SubmitActionsVariantProps = VariantProps<typeof submitActionsVariants>
