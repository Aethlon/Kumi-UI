import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border border-transparent px-2 py-0.5 text-xs font-normal whitespace-nowrap transition-all duration-150 ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 motion-reduce:transition-none [a]:min-h-11 [a]:touch-manipulation [a]:active:scale-[0.98] sm:[a]:min-h-5 [button]:min-h-11 [button]:touch-manipulation [button]:active:scale-[0.98] sm:[button]:min-h-5 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground shadow-[var(--shadow-surface)] [a]:hover:bg-accent",
        destructive:
          "bg-muted text-destructive [a]:hover:bg-accent [a]:hover:text-destructive",
        outline: "bg-muted/50 text-muted-foreground",
        ghost: "hover:bg-muted hover:text-muted-foreground",
        link: "text-primary underline-offset-4 transition-[transform,text-underline-offset] duration-[120ms] ease-[var(--ease-snappy)] hover:-translate-y-px hover:text-foreground hover:underline hover:underline-offset-2 active:scale-[0.98]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
