import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: generic row for a set of Buttons. Wraps by default so a row
   stays usable at 390px; `between` spreads the group edge to edge. */
export const buttonRowVariants = cva(
  "flex w-full min-w-0 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none pointer-coarse:[&_[data-slot=button]]:min-h-11",
  {
    variants: {
      align: {
        start: "items-center justify-start",
        center: "items-center justify-center",
        end: "items-center justify-end",
        between: "items-center justify-between",
      },
      gap: {
        sm: "gap-1.5",
        default: "gap-2",
        lg: "gap-3",
      },
      wrap: {
        true: "flex-wrap",
        false: "flex-nowrap overflow-x-auto overscroll-x-contain",
      },
      variant: {
        default: "",
        bordered: "border-t border-border/35 pt-3",
        quiet: "",
      },
    },
    defaultVariants: { align: "end", gap: "default", wrap: true, variant: "default" },
  },
)

export type ButtonRowVariantProps = VariantProps<typeof buttonRowVariants>
