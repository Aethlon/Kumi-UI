import { cva, type VariantProps } from "class-variance-authority"

/* Focus Scope is visual-neutral by default; `contained` draws the boundary. */
export const focusScopeVariants = cva("outline-none", {
  variants: {
    variant: {
      default: "",
      contained: "rounded-lg border border-border/35 bg-card p-4",
    },
  },
  defaultVariants: { variant: "default" },
})

export type FocusScopeVariantProps = VariantProps<typeof focusScopeVariants>
