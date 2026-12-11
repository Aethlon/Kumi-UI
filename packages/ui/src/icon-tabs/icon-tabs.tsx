import { cn } from "@kumi/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import type {
  IconTabsContentProps,
  IconTabsListProps,
  IconTabsProps,
  IconTabsTriggerProps,
} from "./icon-tabs.types"
import {
  iconTabsListVariants,
  iconTabsTriggerVariants,
} from "./icon-tabs.variants"

/* Icon tabs — icon-only triggers in one matte track over the Tabs primitive.
   Every trigger requires a `label`, which becomes its accessible name;
   roving tabindex, arrow keys and aria-selected come from Base UI Tabs. */

function IconTabs({ className, ...props }: IconTabsProps) {
  return <Tabs data-slot="icon-tabs" className={className} {...props} />
}

function IconTabsList({ className, size, ...props }: IconTabsListProps) {
  return (
    <TabsList
      activateOnFocus
      data-slot="icon-tabs-list"
      className={cn(iconTabsListVariants({ size }), className)}
      {...props}
    />
  )
}

function IconTabsTrigger({
  className,
  size,
  label,
  "aria-label": ariaLabel,
  children,
  ...props
}: IconTabsTriggerProps) {
  return (
    <TabsTrigger
      aria-label={ariaLabel ?? label}
      data-slot="icon-tabs-trigger"
      className={cn(iconTabsTriggerVariants({ size }), className)}
      {...props}
    >
      {children}
      <span className="sr-only">{label}</span>
    </TabsTrigger>
  )
}

function IconTabsContent({ className, ...props }: IconTabsContentProps) {
  return (
    <TabsContent
      data-slot="icon-tabs-content"
      className={cn("data-active:s02-pop-in motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { IconTabs, IconTabsList, IconTabsTrigger, IconTabsContent }
