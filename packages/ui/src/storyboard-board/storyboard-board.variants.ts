import { cva, type VariantProps } from "class-variance-authority"

export const storyboardBoardVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        plain: "border-transparent bg-transparent shadow-none",
      },
      size: {
        default: "p-3 sm:p-4",
        sm: "p-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const storyboardPanelVariants = cva(
  "group/storyboard-panel relative w-40 shrink-0 snap-start rounded-xl border border-border/35 bg-muted/30 p-2 text-left transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:-translate-y-0.5 hover:border-border/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transform-none motion-reduce:active:scale-100 sm:w-44",
  {
    variants: {
      selected: {
        true: "border-brand bg-card ring-1 ring-brand/40",
        false: "",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type StoryboardBoardVariantProps = VariantProps<typeof storyboardBoardVariants>
export type StoryboardPanelVariantProps = VariantProps<typeof storyboardPanelVariants>
