import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const voicePickerVariants = cva(
  "flex w-full min-w-0 flex-col rounded-2xl border text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "gap-2 p-2",
        md: "gap-3 p-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const voicePickerRowVariants = cva(
  "flex min-h-11 min-w-0 items-center gap-3 rounded-lg px-2.5 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-within:ring-3 focus-within:ring-ring/50 motion-reduce:transition-none",
  {
    variants: {
      selected: {
        true: "bg-muted text-foreground",
        false: "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
      },
      size: {
        sm: "py-1.5",
        md: "py-2",
      },
    },
    defaultVariants: { selected: false, size: "md" },
  },
)

export type VoicePickerVariantProps = VariantProps<typeof voicePickerVariants>
export type VoicePickerRowVariantProps = VariantProps<
  typeof voicePickerRowVariants
>
