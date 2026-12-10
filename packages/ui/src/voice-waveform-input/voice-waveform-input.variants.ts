import { cva, type VariantProps } from "class-variance-authority"

export const voiceWaveformInputVariants = cva(
  "flex w-full min-w-0 items-center gap-3 rounded-lg border border-border/35 bg-card px-3 py-2 text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        compact: "px-2 py-1.5",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type VoiceWaveformInputVariantProps = VariantProps<typeof voiceWaveformInputVariants>
