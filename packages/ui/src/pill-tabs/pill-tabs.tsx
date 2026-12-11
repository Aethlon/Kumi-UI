import { cn } from "@kumi/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import type {
  PillTabsContentProps,
  PillTabsListProps,
  PillTabsProps,
  PillTabsTriggerProps,
} from "./pill-tabs.types"
import {
  pillTabsListVariants,
  pillTabsTriggerVariants,
} from "./pill-tabs.variants"

/* Pill tabs — free-standing pill triggers over the Tabs primitive.
   Keyboard (roving tabindex, arrows, Home/End) and aria-selected are
   inherited from @base-ui/react Tabs; the sliding indicator is hidden
   and the active pill is painted with data-active instead. */

function PillTabs({ className, ...props }: PillTabsProps) {
  return <Tabs data-slot="pill-tabs" className={className} {...props} />
}

function PillTabsList({ className, size, ...props }: PillTabsListProps) {
  return (
    <TabsList
      activateOnFocus
      variant="line"
      data-slot="pill-tabs-list"
      className={cn(pillTabsListVariants({ size }), className)}
      {...props}
    />
  )
}

function PillTabsTrigger({ className, size, ...props }: PillTabsTriggerProps) {
  return (
    <TabsTrigger
      data-slot="pill-tabs-trigger"
      className={cn(pillTabsTriggerVariants({ size }), className)}
      {...props}
    />
  )
}

function PillTabsContent({ className, ...props }: PillTabsContentProps) {
  return (
    <TabsContent
      data-slot="pill-tabs-content"
      className={cn("s02-list-in", className)}
      {...props}
    />
  )
}

export { PillTabs, PillTabsList, PillTabsTrigger, PillTabsContent }
