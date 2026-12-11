import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cn } from "@kumi/utils"
import { TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import type {
  VerticalTabsContentProps,
  VerticalTabsListProps,
  VerticalTabsProps,
  VerticalTabsTriggerProps,
} from "./vertical-tabs.types"
import {
  verticalTabsListVariants,
  verticalTabsTriggerVariants,
} from "./vertical-tabs.variants"

/* Vertical tabs — a vertical tablist over the Tabs primitive.
   ArrowUp/ArrowDown move between tabs (Home/End jump to the ends) and
   activation follows focus by default (`activateOnFocus` on the list);
   roving tabindex and aria-selected come from @base-ui/react Tabs.
   The primitive root is rendered directly because the shared Tabs wrapper
   does not forward `orientation`, which the composite list needs to switch
   arrow-key direction; list/trigger/content still come from ../tabs/tabs,
   and the active trigger is painted with data-active instead of the
   wrapper's sliding indicator. */

function VerticalTabs({
  className,
  orientation = "vertical",
  ...props
}: VerticalTabsProps) {
  return (
    <TabsPrimitive.Root
      data-slot="vertical-tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={className}
      {...props}
    />
  )
}

function VerticalTabsList({ className, size, ...props }: VerticalTabsListProps) {
  return (
    <TabsList
      activateOnFocus
      data-slot="vertical-tabs-list"
      className={cn(verticalTabsListVariants({ size }), className)}
      {...props}
    />
  )
}

function VerticalTabsTrigger({
  className,
  size,
  ...props
}: VerticalTabsTriggerProps) {
  return (
    <TabsTrigger
      data-slot="vertical-tabs-trigger"
      className={cn(verticalTabsTriggerVariants({ size }), className)}
      {...props}
    />
  )
}

function VerticalTabsContent({ className, ...props }: VerticalTabsContentProps) {
  return (
    <TabsContent data-slot="vertical-tabs-content" className={cn("s02-list-in", className)} {...props} />
  )
}

export { VerticalTabs, VerticalTabsList, VerticalTabsTrigger, VerticalTabsContent }
