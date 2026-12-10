import { cn } from "@kumi/utils"

import { itemVariants, type ItemVariantProps } from "./item.variants"
import type {
  ItemActionsProps,
  ItemContentProps,
  ItemDescriptionProps,
  ItemIconProps,
  ItemMetaProps,
  ItemProps,
  ItemTitleProps,
} from "./item.types"

function Item({
  variant,
  size,
  className,
  children,
  ...props
}: ItemProps & ItemVariantProps) {
  return (
    <div
      data-slot="item"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(itemVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </div>
  )
}

function ItemIcon({ className, children }: ItemIconProps) {
  return (
    <span
      data-slot="item-icon"
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground ring-1 ring-border/35 transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/item:bg-accent group-hover/item:text-foreground motion-reduce:transition-none [&_svg]:size-4",
        className,
      )}
    >
      {children}
    </span>
  )
}

function ItemContent({ className, children, ...props }: ItemContentProps) {
  return (
    <div data-slot="item-content" className={cn("min-w-0 flex-1", className)} {...props}>
      {children}
    </div>
  )
}

function ItemTitle({ className, children, ...props }: ItemTitleProps) {
  return (
    <div
      data-slot="item-title"
      className={cn("truncate text-sm font-normal text-foreground", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function ItemDescription({ className, children, ...props }: ItemDescriptionProps) {
  return (
    <div
      data-slot="item-description"
      className={cn("truncate text-xs font-normal text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  )
}

function ItemMeta({ className, children, ...props }: ItemMetaProps) {
  return (
    <span
      data-slot="item-meta"
      className={cn(
        "shrink-0 font-dotmatrix text-[0.65rem] tracking-wide whitespace-nowrap text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}

function ItemActions({ className, children, ...props }: ItemActionsProps) {
  return (
    <div
      data-slot="item-actions"
      className={cn(
        "flex shrink-0 items-center gap-1.5 [&_[data-slot=button]]:min-h-11 [&_[data-slot=button]]:min-w-11 sm:[&_[data-slot=button]]:min-h-0 sm:[&_[data-slot=button]]:min-w-0",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemIcon,
  ItemMeta,
  ItemTitle,
}
