import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: the tablist scrolls horizontally inside its own viewport
   (never the page) and fades its edges with a mask. The primitive's sliding
   indicator is hidden; the active trigger paints its own underline. */
export const scrollTabsListVariants = cva(
  "inline-flex h-auto max-w-full scroll-smooth items-center gap-1 overflow-x-auto overscroll-x-contain border-b border-border/35 bg-transparent p-0 motion-reduce:scroll-auto [mask-image:linear-gradient(to_right,transparent_0,black_1.5rem,black_calc(100%-1.5rem),transparent_100%)]",
  {
    variants: {
      size: {
        sm: "gap-0.5",
        md: "gap-1",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const scrollTabsTriggerVariants = cva(
  "-mb-px inline-flex shrink-0 items-center gap-1.5 border-b-2 border-transparent px-2.5 font-normal whitespace-nowrap text-muted-foreground transition-[color,border-color,background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/50 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] data-active:border-foreground data-active:text-foreground motion-reduce:transition-none [&>span.absolute]:hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        sm: "min-h-11 px-2 text-xs sm:min-h-8",
        md: "min-h-11 text-sm sm:min-h-9",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type ScrollTabsListVariantProps = VariantProps<typeof scrollTabsListVariants>
export type ScrollTabsTriggerVariantProps = VariantProps<typeof scrollTabsTriggerVariants>
