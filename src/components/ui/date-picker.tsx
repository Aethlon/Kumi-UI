import * as React from "react"
import { Calendar as CalendarIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

/*
 * DatePicker — minimal single-date popover. Selecting a day (or Today)
 * commits immediately and CLOSES the popover. Controlled by `value`
 * when the prop is present (even when undefined), uncontrolled via
 * `defaultValue` otherwise. Re-clicking the selected day clears it.
 */

type DatePickerProps = {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

function DatePicker(props: DatePickerProps) {
  const { placeholder = "SELECT A DATE", className } = props
  const isControlled = "value" in props
  const [internal, setInternal] = React.useState<Date | undefined>(
    props.defaultValue,
  )
  const [open, setOpen] = React.useState(false)
  const current = isControlled ? props.value : internal

  function commit(date: Date | undefined) {
    if (!isControlled) setInternal(date)
    props.onValueChange?.(date)
  }

  function handleSelect(date: Date | undefined) {
    commit(date)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn("gap-2", className)}
            aria-label="Select date"
          />
        }
      >
        <CalendarIcon size={16} weight="light" />
        <span
          className={cn(
            "font-dotmatrix text-xs",
            current ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {current ? formatDate(current) : placeholder}
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="w-auto p-0">
        <Calendar
          mode="single"
          selected={current}
          onSelect={handleSelect}
          defaultMonth={current}
        />
        <div className="flex items-center justify-between gap-3 border-t border-border/30 px-3 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleSelect(new Date())}
          >
            Today
          </Button>
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {current ? formatDate(current).toUpperCase() : "NO DATE SELECTED"}
          </span>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker }
export type { DatePickerProps }
