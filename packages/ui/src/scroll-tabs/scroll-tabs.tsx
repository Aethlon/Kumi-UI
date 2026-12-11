import { cn } from "@kumi/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import type {
  ScrollTabsContentProps,
  ScrollTabsListProps,
  ScrollTabsProps,
  ScrollTabsTriggerProps,
} from "./scroll-tabs.types"
import {
  scrollTabsListVariants,
  scrollTabsTriggerVariants,
} from "./scroll-tabs.variants"

/* Scroll tabs — a horizontally scrollable underline tablist for long tab
   sets. The list owns its overflow (`overflow-x-auto`, capped at the
   container width) and fades both edges with a mask, so it never pushes
   the page sideways at 390px. Keyboard roving and activation come from
   the Tabs primitive. */

function ScrollTabs({ className, ...props }: ScrollTabsProps) {
  return <Tabs data-slot="scroll-tabs" className={className} {...props} />
}

function ScrollTabsList({ className, size, ...props }: ScrollTabsListProps) {
  return (
    <div data-slot="scroll-tabs-viewport" className="relative max-w-full">
      <TabsList
        activateOnFocus
        variant="line"
        data-slot="scroll-tabs-list"
        className={cn(scrollTabsListVariants({ size }), className)}
        {...props}
      />
    </div>
  )
}

function ScrollTabsTrigger({ className, size, ...props }: ScrollTabsTriggerProps) {
  return (
    <TabsTrigger
      data-slot="scroll-tabs-trigger"
      className={cn(scrollTabsTriggerVariants({ size }), className)}
      {...props}
    />
  )
}

function ScrollTabsContent({ className, ...props }: ScrollTabsContentProps) {
  return (
    <TabsContent
      data-slot="scroll-tabs-content"
      className={cn("s02-list-in", className)}
      {...props}
    />
  )
}

export { ScrollTabs, ScrollTabsList, ScrollTabsTrigger, ScrollTabsContent }
