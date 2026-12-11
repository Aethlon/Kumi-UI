import type * as React from "react"
import { DayPicker } from "react-day-picker"

import { cn } from "@kumi/utils"

/*
 * Calendar primitive on react-day-picker: 44px touch cells on small
 * screens (32px from sm up), brand fill marks the selected day / range
 * endpoints, a brand/10 tint fills the range middle, today carries a
 * small dot plus the word-free "today" aria-current from DayPicker, and
 * outside days sit muted. `DatePicker` now lives in ./date-picker and
 * is re-exported here so existing imports from "./calendar" keep working.
 */

const navButtonStyles =
  "flex size-11 items-center justify-center rounded-lg text-muted-foreground outline-hidden transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 sm:size-7"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        root: "relative",
        months: "flex flex-row flex-wrap gap-x-6 gap-y-4",
        month: "min-w-56 space-y-3",
        month_caption: "relative flex h-7 items-center justify-center",
        caption_label: "text-sm font-normal text-foreground",
        nav: "pointer-events-none absolute inset-x-0 top-3 flex items-center justify-between",
        button_previous: cn(navButtonStyles, "pointer-events-auto"),
        button_next: cn(navButtonStyles, "pointer-events-auto"),
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "flex h-11 w-11 items-center justify-center text-micro sm:h-7 sm:w-8",
        week: "flex w-full",
        day: "relative flex size-11 items-center justify-center p-0 text-center sm:size-8",
        day_button: cn(
          "flex size-11 touch-manipulation items-center justify-center rounded-lg text-sm font-normal text-foreground outline-hidden transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-8",
        ),
        selected:
          "[&>button]:bg-brand [&>button]:text-brand-foreground [&>button:hover]:bg-brand [&>button:hover]:text-brand-foreground",
        today:
          "text-foreground after:absolute after:bottom-0.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-brand after:content-['']",
        outside: "opacity-40 [&>button]:text-muted-foreground",
        disabled: "pointer-events-none opacity-30",
        hidden: "invisible",
        range_start:
          "[&>button]:rounded-l-lg [&>button]:rounded-r-none [&>button]:bg-brand [&>button]:text-brand-foreground",
        range_middle:
          "bg-brand/10 [&>button]:rounded-none! [&>button]:bg-transparent! [&>button]:font-normal [&>button]:text-foreground! [&>button:hover]:bg-accent!",
        range_end:
          "[&>button]:rounded-r-lg [&>button]:rounded-l-none [&>button]:bg-brand [&>button]:text-brand-foreground",
        chevron: "size-3.5 text-muted-foreground",
        ...classNames,
      }}
      {...props}
    />
  )
}

export { Calendar }
export { DatePicker } from "../date-picker/date-picker"
export type { DatePickerProps } from "../date-picker/date-picker"
