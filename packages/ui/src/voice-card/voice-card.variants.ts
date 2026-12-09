import { cva, type VariantProps } from "class-variance-authority"

/* Matte card chrome only: hairline border, flat card surface, brand ring
   reserved for the selected state. No palette utilities, no bold. */
export const voiceCardVariants = cva(
  "group/voice-card flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--ease-snappy)] focus-within:ring-3 focus-within:ring-ring/50",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-transparent shadow-none",
      },
      selected: {
        true: "border-brand/70 ring-1 ring-brand",
        false: "",
      },
    },
    defaultVariants: { variant: "default", selected: false },
  },
)

/* Speaking bars: an opacity loop (`s02-breathe`) while previewing, parked
   flat while idle. The token choreography stops the loop outright under
   `prefers-reduced-motion`; `motion-reduce:animate-none` states it locally. */
export const voiceCardBarVariants = cva(
  "w-0.5 shrink-0 rounded-full transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none",
  {
    variants: {
      playing: {
        true: "bg-brand s02-breathe",
        false: "bg-muted-foreground/40",
      },
    },
    defaultVariants: { playing: false },
  },
)

export type VoiceCardVariantProps = VariantProps<typeof voiceCardVariants>
export type VoiceCardBarVariantProps = VariantProps<typeof voiceCardBarVariants>
