import { cva, type VariantProps } from "class-variance-authority"

export const formActionsVariants = cva(
  "flex min-w-0 flex-wrap items-center gap-2 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      align: {
        start: "justify-start",
        end: "justify-end",
        between: "justify-between",
      },
      variant: {
        default: "border-t border-border/35 pt-4",
        quiet: "",
        sticky:
          "sticky bottom-0 border-t border-border/35 bg-card pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
      },
    },
    defaultVariants: { align: "end", variant: "default" },
  },
)

export type FormActionsVariantProps = VariantProps<typeof formActionsVariants>
