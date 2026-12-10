import { cva, type VariantProps } from "class-variance-authority"

/* Clip-based sr-only treatment. `focusable` reveals the element when focused. */
export const visuallyHiddenVariants = cva(
  "absolute h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 text-sm font-normal [clip:rect(0,0,0,0)] [clip-path:inset(50%)]",
  {
    variants: {
      variant: {
        default: "",
        focusable:
          "focus:absolute focus:h-auto focus:w-auto focus:overflow-visible focus:whitespace-normal focus:[clip:auto] focus:[clip-path:none] focus-visible:ring-3 focus-visible:ring-ring/50",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type VisuallyHiddenVariantProps = VariantProps<typeof visuallyHiddenVariants>
