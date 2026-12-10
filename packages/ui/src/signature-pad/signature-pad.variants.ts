import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Size drives the canvas height
   through a descendant selector so one cva map owns the geometry. */
export const signaturePadVariants = cva(
  "grid w-full max-w-xl gap-3 rounded-2xl p-4 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card",
        quiet: "border border-transparent bg-transparent px-0",
      },
      size: {
        sm: "[&_[data-slot=signature-pad-canvas]]:h-28",
        md: "[&_[data-slot=signature-pad-canvas]]:h-44",
        lg: "[&_[data-slot=signature-pad-canvas]]:h-56",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SignaturePadVariantProps = VariantProps<typeof signaturePadVariants>
