import { cva, type VariantProps } from "class-variance-authority"

/* Token surfaces only: matte card chrome, hairline borders, telemetry hues
   reserved for the mood dot. No palette utilities, no bold. */

export const characterCardVariants = cva(
  "w-full max-w-sm gap-0 border border-border/35 py-0 shadow-[var(--shadow-card)]",
  {
    variants: {
      layout: {
        default: "",
        compact: "max-w-xs",
      },
    },
    defaultVariants: { layout: "default" },
  },
)

export const characterPortraitVariants = cva(
  "relative flex items-center gap-3 border-b border-border/35 bg-muted/50",
  {
    variants: {
      layout: {
        default: "px-4 pt-5 pb-4",
        compact: "px-3 pt-3 pb-3",
      },
    },
    defaultVariants: { layout: "default" },
  },
)

export const characterMoodDotVariants = cva(
  "size-2 shrink-0 rounded-full transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      mood: {
        cheerful: "bg-rx-emerald",
        calm: "bg-rx-sky",
        focused: "bg-brand",
        weary: "bg-rx-amber",
        mischievous: "bg-rx-violet",
      },
    },
    defaultVariants: { mood: "calm" },
  },
)

export const characterTraitChipVariants = cva(
  "inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-xs font-normal whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:-translate-y-px focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transform-none",
  {
    variants: {
      active: {
        true: "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
        false:
          "border-border/35 bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
)

export type CharacterCardVariantProps = VariantProps<typeof characterCardVariants>
export type CharacterMoodDotVariantProps = VariantProps<typeof characterMoodDotVariants>
export type CharacterTraitChipVariantProps = VariantProps<typeof characterTraitChipVariants>
