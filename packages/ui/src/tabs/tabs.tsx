import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, useReducedMotion } from "motion/react"

import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

/** Mirrored active value for the sliding indicator: controlled roots read
 * `value`; uncontrolled roots sync via onValueChange (incl. Base UI fallbacks). */
const TabsActiveValueContext = React.createContext<TabsPrimitive.Tab.Value>(undefined)

/** Per-TabsList layoutId scope for the sliding indicator. */
const TabsIndicatorIdContext = React.createContext<string | null>(null)

function Tabs({
  className,
  orientation = "horizontal",
  value,
  defaultValue,
  onValueChange,
  ...props
}: TabsPrimitive.Root.Props) {
  const [internalValue, setInternalValue] = React.useState<TabsPrimitive.Tab.Value>(defaultValue)
  const activeValue = value !== undefined ? value : internalValue

  const handleValueChange = React.useCallback<
    NonNullable<TabsPrimitive.Root.Props["onValueChange"]>
  >(
    (nextValue, eventDetails) => {
      onValueChange?.(nextValue, eventDetails)
      if (!eventDetails.isCanceled) {
        setInternalValue(nextValue)
      }
    },
    [onValueChange]
  )

  return (
    <TabsActiveValueContext.Provider value={activeValue}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-orientation={orientation}
        value={value}
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        className={cn(
          "group/tabs flex gap-2 data-horizontal:flex-col",
          className
        )}
        {...props}
      />
    </TabsActiveValueContext.Provider>
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 pointer-coarse:group-data-horizontal/tabs:h-11 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-8 rounded-none bg-transparent p-0",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  const indicatorId = React.useId()

  return (
    <TabsIndicatorIdContext.Provider value={indicatorId}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        data-variant={variant}
        className={cn(tabsListVariants({ variant }), className)}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    </TabsIndicatorIdContext.Provider>
  )
}

function TabsTrigger({
  className,
  value,
  children,
  ...props
}: TabsPrimitive.Tab.Props) {
  const activeValue = React.useContext(TabsActiveValueContext)
  const indicatorId = React.useContext(TabsIndicatorIdContext)
  const reduceMotion = useReducedMotion()
  const isActive =
    value !== undefined && activeValue !== undefined && value === activeValue
  const indicatorClassName = cn(
    "pointer-events-none absolute",
    "group-data-[variant=default]/tabs-list:inset-0 group-data-[variant=default]/tabs-list:rounded-md group-data-[variant=default]/tabs-list:bg-background group-data-[variant=default]/tabs-list:shadow-[var(--shadow-surface)]",
    "group-data-[variant=line]/tabs-list:bg-foreground",
    "group-data-[variant=line]/tabs-list:group-data-horizontal/tabs:inset-x-0 group-data-[variant=line]/tabs-list:group-data-horizontal/tabs:bottom-[-5px] group-data-[variant=line]/tabs-list:group-data-horizontal/tabs:h-px",
    "group-data-[variant=line]/tabs-list:group-data-vertical/tabs:inset-y-0 group-data-[variant=line]/tabs-list:group-data-vertical/tabs:-right-1 group-data-[variant=line]/tabs-list:group-data-vertical/tabs:w-0.5"
  )

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-normal whitespace-nowrap text-muted-foreground pointer-coarse:min-h-11 transition-[background-color,color,transform,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:text-foreground data-active:text-foreground data-active:font-normal focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 group-data-[variant=default]/tabs-list:not-data-active:hover:bg-accent/60 group-data-[variant=default]/tabs-list:not-data-active:focus-visible:bg-accent/60 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:text-muted-foreground group-data-[variant=line]/tabs-list:font-normal group-data-[variant=line]/tabs-list:hover:text-foreground group-data-[variant=line]/tabs-list:data-active:text-foreground group-data-[variant=line]/tabs-list:data-active:font-normal [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {isActive && indicatorId ? (
        reduceMotion ? (
          <span className={indicatorClassName} />
        ) : (
          <motion.span
            layoutId={indicatorId}
            transition={easeSnappy}
            className={indicatorClassName}
          />
        )
      ) : null}
      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </TabsPrimitive.Tab>
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 text-sm outline-none animate-[s02-fade-in_200ms_var(--ease-smooth)_both] motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
