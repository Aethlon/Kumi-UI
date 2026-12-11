import { cva, type VariantProps } from "class-variance-authority"

export const verificationInputVariants = cva("flex w-full min-w-0 flex-col gap-1.5", {
  variants: {
    size: {
      sm: "",
      default: "",
      lg: "",
    },
  },
  defaultVariants: { size: "default" },
})

export type VerificationInputVariantProps = VariantProps<typeof verificationInputVariants>

export const verificationInputBoxVariants = cva(
  "shrink-0 rounded-lg border border-border/35 bg-muted/45 px-0 text-center font-dotmatrix font-normal text-foreground shadow-none transition-[background-color,box-shadow,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:bg-muted/65 focus-visible:bg-card focus-visible:shadow-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/60",
  {
    variants: {
      size: {
        sm: "h-11 w-11 text-sm sm:h-10 sm:w-10",
        default: "h-11 w-11 text-base sm:w-11",
        lg: "h-12 w-12 text-lg sm:w-12",
      },
    },
    defaultVariants: { size: "default" },
  },
)
