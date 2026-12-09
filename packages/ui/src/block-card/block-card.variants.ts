import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Hidden blocks get a dashed
   hairline so the off state reads at a glance without dimming the controls. */
export const blockCardVariants = cva(
  "group/block-card w-full max-w-full overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:border-ring/60",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/40",
      },
      size: {
        sm: "p-3",
        md: "p-4",
      },
      state: {
        visible: "",
        hidden: "border-dashed border-border/50",
      },
    },
    defaultVariants: { variant: "default", size: "md", state: "visible" },
  },
)

export type BlockCardVariantProps = VariantProps<typeof blockCardVariants>
