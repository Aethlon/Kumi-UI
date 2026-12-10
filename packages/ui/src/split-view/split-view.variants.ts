import { cva, type VariantProps } from "class-variance-authority"

/*
 * orientation "horizontal" = panes side-by-side (stacked below sm);
 * orientation "vertical" = panes stacked top/bottom.
 */
export const splitViewVariants = cva("flex w-full min-w-0", {
  variants: {
    orientation: {
      horizontal: "flex-col sm:flex-row",
      vertical: "flex-col",
    },
    variant: {
      default: "",
      muted: "rounded-lg bg-muted/30",
    },
  },
  defaultVariants: { orientation: "horizontal", variant: "default" },
})

export const splitDividerVariants = cva(
  "group/split-divider relative flex shrink-0 touch-none items-center justify-center outline-none transition-[background-color] duration-150 ease-[var(--ease-snappy)] active:bg-accent/80 motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-[18px] pointer-coarse:before:content-[''] sm:pointer-coarse:before:inset-y-0 sm:pointer-coarse:before:-inset-x-[18px]",
  {
    variants: {
      orientation: {
        horizontal: "h-2 w-full cursor-row-resize sm:h-full sm:w-2 sm:cursor-col-resize",
        vertical: "h-2 w-full cursor-row-resize",
      },
      variant: {
        default: "bg-transparent hover:bg-accent/70 data-[dragging=true]:bg-accent",
        muted: "bg-muted/60 hover:bg-accent data-[dragging=true]:bg-accent",
      },
    },
    defaultVariants: { orientation: "horizontal", variant: "default" },
  },
)

export type SplitViewVariantProps = VariantProps<typeof splitViewVariants>
export type SplitDividerVariantProps = VariantProps<typeof splitDividerVariants>
