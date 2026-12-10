import type * as React from "react"

import type { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"
import type {
  IconTabsListVariantProps,
  IconTabsTriggerVariantProps,
} from "./icon-tabs.variants"

/* Public props types for icon-tabs. `label` on the trigger is required: it
   becomes the tab's accessible name so icon-only tabs stay usable with a
   screen reader (an explicit `aria-label` still wins when provided). */
export type IconTabsProps = React.ComponentProps<typeof Tabs>
export type IconTabsListProps = React.ComponentProps<typeof TabsList> &
  IconTabsListVariantProps
export type IconTabsTriggerProps = React.ComponentProps<typeof TabsTrigger> &
  IconTabsTriggerVariantProps & {
    /** Accessible name for the icon-only tab. */
    label: string
  }
export type IconTabsContentProps = React.ComponentProps<typeof TabsContent>
