import { cva, type VariantProps } from "class-variance-authority"

/* Attached matte bar that hosts MessageActions; hover reveal is composed in the component. */
export const messageActionsBarVariants = cva(
  "inline-flex w-fit max-w-full items-center gap-0.5 rounded-lg border border-border/35 bg-card px-1 py-0.5 shadow-[var(--shadow-surface)] transition-[opacity,translate,background-color] duration-200 ease-[var(--ease-smooth)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MessageActionsBarVariantProps = VariantProps<typeof messageActionsBarVariants>
