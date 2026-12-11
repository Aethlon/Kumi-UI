import { cva, type VariantProps } from "class-variance-authority"

/** Strip chrome for the file-tab list. The list scrolls internally. */
export const codeTabsVariants = cva(
  "max-w-full min-w-0 overflow-x-auto overscroll-x-contain text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [scrollbar-width:thin]",
  {
    variants: {
      variant: {
        flush: "flex items-end gap-1 border-b border-border/35",
        boxed: "flex items-center gap-1 rounded-lg bg-muted/60 p-1",
        underline: "flex items-end gap-4 border-b border-border/35 px-2",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "flush", density: "default" },
  },
)

/** Per-file tab. Active state keys off `data-active` (set by the component). */
export const codeTabVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-normal whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/70 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-active:text-foreground group-data-[variant=boxed]:rounded-md group-data-[variant=boxed]:data-active:bg-background group-data-[variant=boxed]:data-active:shadow-[var(--shadow-surface)] group-data-[variant=flush]:rounded-t-lg group-data-[variant=flush]:border group-data-[variant=flush]:border-b-0 group-data-[variant=flush]:border-transparent group-data-[variant=flush]:data-active:border-border/35 group-data-[variant=flush]:data-active:bg-card group-data-[variant=underline]:border-b-2 group-data-[variant=underline]:border-transparent group-data-[variant=underline]:data-active:border-brand",
  {
    variants: {
      density: {
        default: "min-h-11 px-3 py-1.5 text-sm",
        compact: "min-h-11 px-2 py-1 text-xs",
      },
    },
    defaultVariants: { density: "default" },
  },
)

export type CodeTabsVariantProps = VariantProps<typeof codeTabsVariants>
export type CodeTabVariantProps = VariantProps<typeof codeTabVariants>
