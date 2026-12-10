import type * as React from "react"

import type { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import type {
  PillTabsListVariantProps,
  PillTabsTriggerVariantProps,
} from "./pill-tabs.variants"

/* Public props types for pill-tabs. The Base UI Tabs types stay the single
   source of truth; these aliases add the local `size` variant props. */
export type PillTabsProps = React.ComponentProps<typeof Tabs>
export type PillTabsListProps = React.ComponentProps<typeof TabsList> &
  PillTabsListVariantProps
export type PillTabsTriggerProps = React.ComponentProps<typeof TabsTrigger> &
  PillTabsTriggerVariantProps
export type PillTabsContentProps = React.ComponentProps<typeof TabsContent>
