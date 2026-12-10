import type * as React from "react"

import type { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import type {
  SegmentedTabsListVariantProps,
  SegmentedTabsTriggerVariantProps,
} from "./segmented-tabs.variants"

/* Public props types for segmented-tabs. The Base UI Tabs types stay the
   single source of truth; these aliases add the local `size` variant. */
export type SegmentedTabsProps = React.ComponentProps<typeof Tabs>
export type SegmentedTabsListProps = React.ComponentProps<typeof TabsList> &
  SegmentedTabsListVariantProps
export type SegmentedTabsTriggerProps = React.ComponentProps<typeof TabsTrigger> &
  SegmentedTabsTriggerVariantProps
export type SegmentedTabsContentProps = React.ComponentProps<typeof TabsContent>
