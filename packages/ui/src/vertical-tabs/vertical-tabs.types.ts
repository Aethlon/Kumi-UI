import type * as React from "react"

import type { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import type {
  VerticalTabsListVariantProps,
  VerticalTabsTriggerVariantProps,
} from "./vertical-tabs.variants"

/* Public props types for vertical-tabs. The Tabs primitive stays the single
   source of truth for keyboard and ARIA behavior; these aliases add the
   local `size` variant props. */
export type VerticalTabsProps = React.ComponentProps<typeof Tabs>
export type VerticalTabsListProps = React.ComponentProps<typeof TabsList> &
  VerticalTabsListVariantProps
export type VerticalTabsTriggerProps = React.ComponentProps<typeof TabsTrigger> &
  VerticalTabsTriggerVariantProps
export type VerticalTabsContentProps = React.ComponentProps<typeof TabsContent>
