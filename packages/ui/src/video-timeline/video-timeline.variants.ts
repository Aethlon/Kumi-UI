import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic surfaces, reactive hues, hairlines. No palette classes. */

export const videoTimelineVariants = cva(
  "w-full max-w-full rounded-2xl border border-border/35 bg-card p-3 text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "bg-transparent shadow-none",
      },
      size: {
        sm: "p-2.5",
        md: "p-3",
        lg: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type VideoTimelineVariantProps = VariantProps<typeof videoTimelineVariants>

/** Lane height per size. */
export const videoTimelineLaneVariants = cva("relative w-full overflow-hidden rounded-lg border border-border/35 bg-muted/40", {
  variants: {
    size: {
      sm: "h-8",
      md: "h-10",
      lg: "h-12",
    },
  },
  defaultVariants: { size: "md" },
})

export type VideoTimelineLaneVariantProps = VariantProps<typeof videoTimelineLaneVariants>

/** Clip segment colored by a semantic reactive token; selected lifts to a crisp ring. */
export const videoTimelineClipVariants = cva(
  "group/clip absolute inset-y-1 flex items-center gap-1 overflow-hidden rounded-md border px-1.5 text-left text-xs font-normal outline-none transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      tone: {
        brand: "border-brand/40 bg-brand/15 text-foreground hover:bg-brand/25",
        sky: "border-rx-sky/40 bg-rx-sky/15 text-foreground hover:bg-rx-sky/25",
        emerald: "border-rx-emerald/40 bg-rx-emerald/15 text-foreground hover:bg-rx-emerald/25",
        amber: "border-rx-amber/40 bg-rx-amber/15 text-foreground hover:bg-rx-amber/25",
        rose: "border-rx-rose/40 bg-rx-rose/15 text-foreground hover:bg-rx-rose/25",
        violet: "border-rx-violet/40 bg-rx-violet/15 text-foreground hover:bg-rx-violet/25",
        cyan: "border-rx-cyan/40 bg-rx-cyan/15 text-foreground hover:bg-rx-cyan/25",
        orange: "border-rx-orange/40 bg-rx-orange/15 text-foreground hover:bg-rx-orange/25",
        muted: "border-border/60 bg-muted text-foreground hover:bg-accent",
      },
      selected: {
        true: "ring-2 ring-foreground/70 ring-inset",
        false: "",
      },
    },
    defaultVariants: { tone: "brand", selected: false },
  },
)

export type VideoTimelineClipVariantProps = VariantProps<typeof videoTimelineClipVariants>
