import { cva, type VariantProps } from "class-variance-authority"

export const formattedInputVariants = cva("flex w-full min-w-0 flex-col gap-1.5", {
  variants: {
    size: {
      sm: "",
      default: "",
      lg: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type FormattedInputVariantProps = VariantProps<typeof formattedInputVariants>

export const formattedInputControlVariants = cva(
  "group/formatted-input flex min-h-11 w-full min-w-0 touch-manipulation items-center rounded-lg border border-border/35 bg-muted/45 text-foreground transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/65 focus-within:bg-card focus-within:ring-3 focus-within:ring-ring/50 focus-within:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)] has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:border-destructive/60 has-[input[aria-invalid=true]]:focus-within:ring-destructive/40",
  {
    variants: {
      size: {
        sm: "min-h-11 [&_input]:text-xs sm:min-h-9",
        default: "min-h-11 sm:min-h-10",
        lg: "min-h-11 [&_input]:text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
)
