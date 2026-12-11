import { cva, type VariantProps } from "class-variance-authority"

export const measurementInputVariants = cva("flex w-full min-w-0 flex-col gap-1.5", {
  variants: {
    size: {
      sm: "",
      default: "",
      lg: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type MeasurementInputVariantProps = VariantProps<typeof measurementInputVariants>

export const measurementInputControlVariants = cva(
  "pointer-coarse:min-h-11 flex min-h-10 w-full min-w-0 items-stretch rounded-lg border border-border/35 bg-muted/45 text-foreground transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/65 focus-within:bg-card focus-within:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent),0_0_0_4px_color-mix(in_srgb,var(--foreground)_6%,transparent)] has-[input:disabled]:opacity-50 has-[select:disabled]:opacity-50 has-[input[aria-invalid=true]]:border-destructive/60",
  {
    variants: {
      size: {
        sm: "min-h-9 [&_input]:text-xs",
        default: "min-h-10",
        lg: "min-h-11 [&_input]:text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
)
