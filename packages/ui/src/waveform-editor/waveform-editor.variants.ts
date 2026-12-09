import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Selection uses --brand,
   base bars use the muted foreground, and the panel keeps a quiet /35 hairline. */
export const waveformEditorVariants = cva(
  "group/waveform-editor w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        plain: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-3",
        default: "p-4",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type WaveformEditorVariantProps = VariantProps<typeof waveformEditorVariants>
