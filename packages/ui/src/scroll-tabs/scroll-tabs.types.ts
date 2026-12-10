import type * as React from "react"

import type { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import type {
  ScrollTabsListVariantProps,
  ScrollTabsTriggerVariantProps,
} from "./scroll-tabs.variants"

/* Public props types for scroll-tabs, over the Tabs primitive. */
export type ScrollTabsProps = React.ComponentProps<typeof Tabs>
export type ScrollTabsListProps = React.ComponentProps<typeof TabsList> &
  ScrollTabsListVariantProps
export type ScrollTabsTriggerProps = React.ComponentProps<typeof TabsTrigger> &
  ScrollTabsTriggerVariantProps
export type ScrollTabsContentProps = React.ComponentProps<typeof TabsContent>
