import type * as React from "react"

import type { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import type {
  UnderlineTabsListVariantProps,
  UnderlineTabsTriggerVariantProps,
} from "./underline-tabs.variants"

/* Public props types for underline-tabs, over the Tabs primitive. */
export type UnderlineTabsProps = React.ComponentProps<typeof Tabs>
export type UnderlineTabsListProps = React.ComponentProps<typeof TabsList> &
  UnderlineTabsListVariantProps
export type UnderlineTabsTriggerProps = React.ComponentProps<typeof TabsTrigger> &
  UnderlineTabsTriggerVariantProps
export type UnderlineTabsContentProps = React.ComponentProps<typeof TabsContent>
