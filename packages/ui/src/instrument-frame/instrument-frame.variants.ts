import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: telemetry instrument frame. Header strip + readout strip +
   body/footer, hairline /35 rules, rounded-2xl outer frame. */
export const instrumentFrameVariants = cva(
  "flex min-w-0 flex-col overflow-hidden rounded-2xl border text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-border/25 bg-background",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const instrumentFrameBodyVariants = cva(
  "flex min-w-0 flex-1 flex-col",
  {
    variants: {
      size: {
        sm: "gap-2.5 p-3",
        default: "gap-3 p-4",
        lg: "gap-4 p-5",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export const instrumentFrameReadoutValueVariants = cva(
  "font-dotmatrix text-sm tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        neutral: "text-foreground",
        brand: "text-brand",
        emerald: "text-rx-emerald",
        amber: "text-rx-amber",
        rose: "text-rx-rose",
        sky: "text-rx-sky",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
)

export type InstrumentFrameVariantProps = VariantProps<
  typeof instrumentFrameVariants
>
export type InstrumentFrameBodyVariantProps = VariantProps<
  typeof instrumentFrameBodyVariants
>
export type InstrumentFrameReadoutValueVariantProps = VariantProps<
  typeof instrumentFrameReadoutValueVariants
>
