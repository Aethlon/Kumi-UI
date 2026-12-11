import { cn } from "@kumi/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/tabs"

import { tabListVariants, type TabListVariantProps } from "./tab-list.variants"
import type { TabListProps } from "./tab-list.types"

/*
 * TabList - generic items-driven wrapper over the Tabs primitive. Panels
 * come from the `panels` prop (matched by id) or from `children` when the
 * caller composes TabsContent elements itself. Keyboard traversal (arrow
 * keys, Home/End) is inherited from Base UI via Tabs.
 */

function TabList({
  items,
  panels,
  value,
  defaultValue,
  onValueChange,
  variant = "default",
  orientation = "horizontal",
  size,
  className,
  children,
  ...props
}: TabListProps & TabListVariantProps) {
  const resolvedOrientation = orientation ?? "horizontal"
  return (
    <div
      data-slot="tab-list"
      className={cn(tabListVariants({ orientation: resolvedOrientation, size }), className)}
      {...props}
    >
      <Tabs
        orientation={resolvedOrientation}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => {
          if (typeof next === "string") onValueChange?.(next)
        }}
        className={cn(
          "min-w-0",
          orientation === "vertical" ? "flex-row items-start" : "flex-col",
          "[&_[data-slot=tabs-content]]:min-w-0",
        )}
      >
        <TabsList variant={variant} aria-label={props["aria-label"]}>
          {items.map((item) => (
            <TabsTrigger key={item.id} value={item.id} disabled={item.disabled}>
              {item.icon ? (
                <span aria-hidden className="inline-flex shrink-0">
                  {item.icon}
                </span>
              ) : null}
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {children ??
          panels?.map((panel) => (
            <TabsContent key={panel.id} value={panel.id} className="min-w-0 flex-1">
              {panel.content}
            </TabsContent>
          ))}
      </Tabs>
    </div>
  )
}

export { TabList }
