"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"

import { cn } from "@kumi/utils"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "@kumi/icons"
import { Spinner } from "../spinner/spinner"

const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  "aria-invalid": ariaInvalid,
  ref: refProp,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  const invalid = ariaInvalid === true || ariaInvalid === "true"
  const [shaking, setShaking] = React.useState(false)
  const nodeRef = React.useRef<HTMLButtonElement | null>(null)
  const prevInvalidRef = React.useRef(invalid)

  const setTriggerRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      nodeRef.current = node
      if (typeof refProp === "function") {
        refProp(node)
      } else if (refProp && typeof refProp === "object") {
        ;(refProp as React.MutableRefObject<HTMLButtonElement | null>).current = node
      }
    },
    [refProp],
  )

  // Error feedback: shake once (<=200ms, WAAPI) on the rising edge of
  // aria-invalid - never on mount, never looping, and skipped entirely
  // under prefers-reduced-motion. The data-shaking state still toggles
  // so the feedback contract is observable without animation playback.
  React.useEffect(() => {
    const wasInvalid = prevInvalidRef.current
    prevInvalidRef.current = invalid
    if (!invalid) {
      setShaking(false)
      return
    }
    if (wasInvalid) return
    setShaking(true)
    const el = nodeRef.current
    if (
      el &&
      typeof el.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      try {
        el.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-3px)" },
            { transform: "translateX(3px)" },
            { transform: "translateX(-2px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 200, iterations: 1 },
        )
      } catch {
        // Element.animate unavailable in some environments; state set above.
      }
    }
    const timer = window.setTimeout(() => setShaking(false), 200)
    return () => window.clearTimeout(timer)
  }, [invalid])

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex min-h-11 w-fit touch-manipulation items-center justify-between gap-1.5 rounded-lg bg-muted/40 py-1 pr-2 pl-3 text-sm font-normal text-foreground whitespace-nowrap transition-[background-color,box-shadow,transform] duration-[120ms] ease-[var(--ease-snappy)] outline-none select-none hover:bg-muted/60 active:scale-[0.98] motion-reduce:transition-none data-open:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 aria-invalid:ring-destructive/30 data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 sm:min-h-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&>svg]:transition-transform [&>svg]:duration-200 [&>svg]:ease-[var(--ease-snappy)] [&[data-open]>svg]:rotate-180",
        className
      )}
      {...props}
      ref={setTriggerRef}
      data-shaking={shaking || undefined}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  loading = false,
  loadingText = "Loading…",
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  > & {
    /** Shows a spinner row at the top of the popup; children still render below it. */
    loading?: boolean
    loadingText?: string
  }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          aria-busy={loading || undefined}
          className={cn(
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) max-w-[calc(100vw-1.5rem)] min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto overscroll-contain rounded-lg bg-popover p-1 shadow-[var(--shadow-surface)] data-open:s02-menu-in data-closed:s02-menu-out",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          {loading ? (
            <div
              data-slot="select-loading"
              className="flex items-center gap-2 px-2 py-1.5 text-sm font-normal text-muted-foreground"
            >
              <Spinner />
              <span>{loadingText}</span>
            </div>
          ) : null}
          <SelectPrimitive.List className="s02-list-in">{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-1.5 py-1 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase", className)}
      {...props}
    />
  )
}

function SelectEmpty({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="option"
      aria-disabled="true"
      aria-selected="false"
      data-slot="select-empty"
      className={cn(
        "px-2 py-3 text-center text-sm font-normal text-muted-foreground select-none",
        className
      )}
      {...props}
    >
      {children ?? "No results found."}
    </div>
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-11 w-full cursor-pointer touch-manipulation items-center gap-1.5 rounded-md py-1.5 pr-8 pl-2 text-sm font-normal text-muted-foreground outline-hidden select-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent/80 hover:text-foreground active:scale-[0.98] data-highlighted:translate-x-0.5 data-highlighted:bg-accent data-highlighted:text-foreground data-selected:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 sm:min-h-9 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span
            className="s02-check-pop pointer-events-none absolute right-2 flex size-4 items-center justify-center"
            style={{ animationDuration: "250ms" }}
          />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
