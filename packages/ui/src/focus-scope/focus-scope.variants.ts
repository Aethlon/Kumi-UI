import { cva, type VariantProps } from "class-variance-authority"

/* Focus Scope is visual-neutral by default; `contained` draws the boundary.
   The boundary settles when the trap engages (data-enabled) instead of
   snapping, and the container itself is a focusable ring target. */
export const focusScopeVariants = cva(
  "rounded-lg outline-none transition-[border-color,box-shadow,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        contained:
          "border border-border/35 bg-card p-4 data-[enabled=true]:border-border/60 data-[enabled=true]:ring-1 data-[enabled=true]:ring-ring/30",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type FocusScopeVariantProps = VariantProps<typeof focusScopeVariants>
