import { cn } from "@kumi/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import type {
  UnderlineTabsContentProps,
  UnderlineTabsListProps,
  UnderlineTabsProps,
  UnderlineTabsTriggerProps,
} from "./underline-tabs.types"
import {
  underlineTabsListVariants,
  underlineTabsTriggerVariants,
} from "./underline-tabs.variants"

/* Underline tabs — flat text tabs over a hairline rule, powered by the Tabs
   primitive. The list scrolls horizontally inside its own box so it never
   overflows the page at small widths; for a dedicated scroll rail with edge
   fades use scroll-tabs instead. */

function UnderlineTabs({ className, ...props }: UnderlineTabsProps) {
  return <Tabs data-slot="underline-tabs" className={className} {...props} />
}

function UnderlineTabsList({ className, size, ...props }: UnderlineTabsListProps) {
  return (
    <TabsList
      activateOnFocus
      variant="line"
      data-slot="underline-tabs-list"
      className={cn(underlineTabsListVariants({ size }), className)}
      {...props}
    />
  )
}

function UnderlineTabsTrigger({
  className,
  size,
  ...props
}: UnderlineTabsTriggerProps) {
  return (
    <TabsTrigger
      data-slot="underline-tabs-trigger"
      className={cn(underlineTabsTriggerVariants({ size }), className)}
      {...props}
    />
  )
}

function UnderlineTabsContent({ className, ...props }: UnderlineTabsContentProps) {
  return (
    <TabsContent data-slot="underline-tabs-content" className={cn("s02-list-in", className)} {...props} />
  )
}

export { UnderlineTabs, UnderlineTabsList, UnderlineTabsTrigger, UnderlineTabsContent }
