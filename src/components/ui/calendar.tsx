import type * as React from "react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"

/*
 * Calendar primitive on react-day-picker, tightened to 32px cells:
 * brand fill marks the selected day / range endpoints, a brand/10 tint
 * fills the range middle, today carries a small dot, and outside days
 * sit muted. `DatePicker` now lives in ./date-picker and is re-exported
 * here so existing imports from "@/components/ui/calendar" keep working.
 */

const navButtonStyles =
  "flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-hidden transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40"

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
        caption_label: "text-sm font-medium text-foreground",
        nav: "pointer-events-none absolute inset-x-0 top-3 flex items-center justify-between",
        button_previous: cn(navButtonStyles, "pointer-events-auto"),
        button_next: cn(navButtonStyles, "pointer-events-auto"),
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "flex h-7 w-8 items-center justify-center text-micro",
        week: "flex w-full",
        day: "relative flex size-8 items-center justify-center p-0 text-center",
        day_button: cn(
          "flex size-8 items-center justify-center rounded-lg text-sm font-normal text-foreground outline-hidden transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        ),
        selected:
          "[&>button]:bg-brand [&>button]:text-brand-foreground [&>button:hover]:bg-brand [&>button:hover]:text-brand-foreground",
        today:
          "font-medium text-foreground after:absolute after:bottom-0.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-brand after:content-[''] [&>button]:font-medium",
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
export { DatePicker } from "@/components/ui/date-picker"
export type { DatePickerProps } from "@/components/ui/date-picker"
