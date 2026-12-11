import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: flat row on a hairline, active underline painted over the
   border. The Tabs primitive's sliding indicator is hidden and the active
   trigger carries its own underline via data-active. */
export const underlineTabsListVariants = cva(
  "inline-flex h-auto max-w-full items-center gap-6 overflow-x-auto border-b border-border/35 bg-transparent p-0",
  {
    variants: {
      size: {
        sm: "gap-4",
        md: "gap-6",
        lg: "gap-8",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const underlineTabsTriggerVariants = cva(
  "-mb-px inline-flex shrink-0 touch-manipulation items-center gap-1.5 border-b-2 border-transparent px-1 font-normal whitespace-nowrap text-muted-foreground transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none data-active:border-foreground data-active:text-foreground motion-reduce:transition-none [&>span.absolute]:hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        sm: "h-8 text-xs",
        md: "h-9 text-sm",
        lg: "h-10 text-sm",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type UnderlineTabsListVariantProps = VariantProps<typeof underlineTabsListVariants>
export type UnderlineTabsTriggerVariantProps = VariantProps<typeof underlineTabsTriggerVariants>
