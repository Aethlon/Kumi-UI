import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const errorMessageVariants = cva(
  "group/error-message flex min-w-0 flex-col gap-1.5",
  {
    variants: {
      tone: {
        destructive: "",
        muted: "opacity-90",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { tone: "destructive", size: "md" },
  },
)

export type ErrorMessageVariantProps = VariantProps<typeof errorMessageVariants>
