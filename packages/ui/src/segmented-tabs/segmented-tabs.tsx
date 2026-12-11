import { cn } from "@kumi/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import type {
  SegmentedTabsContentProps,
  SegmentedTabsListProps,
  SegmentedTabsProps,
  SegmentedTabsTriggerProps,
} from "./segmented-tabs.types"
import {
  segmentedTabsListVariants,
  segmentedTabsTriggerVariants,
} from "./segmented-tabs.variants"

/* Segmented tabs — equal-width segments in one matte track, powered by
   the Tabs primitive's sliding indicator and roving tabindex. */

function SegmentedTabs({ className, ...props }: SegmentedTabsProps) {
  return <Tabs data-slot="segmented-tabs" className={className} {...props} />
}

function SegmentedTabsList({ className, size, ...props }: SegmentedTabsListProps) {
  return (
    <TabsList
      activateOnFocus
      data-slot="segmented-tabs-list"
      className={cn(segmentedTabsListVariants({ size }), className)}
      {...props}
    />
  )
}

function SegmentedTabsTrigger({
  className,
  size,
  ...props
}: SegmentedTabsTriggerProps) {
  return (
    <TabsTrigger
      data-slot="segmented-tabs-trigger"
      className={cn(segmentedTabsTriggerVariants({ size }), className)}
      {...props}
    />
  )
}

function SegmentedTabsContent({ className, ...props }: SegmentedTabsContentProps) {
  return (
    <TabsContent
      data-slot="segmented-tabs-content"
      className={cn("s02-list-in", className)}
      {...props}
    />
  )
}

export { SegmentedTabs, SegmentedTabsList, SegmentedTabsTrigger, SegmentedTabsContent }
