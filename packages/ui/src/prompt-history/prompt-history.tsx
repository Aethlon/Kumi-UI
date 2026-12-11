import * as React from "react"
import { ClockCounterClockwiseIcon as ClockCounterClockwise } from "@kumi/icons"

import { Button } from "../button/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../command/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { cn } from "@kumi/utils"

interface PromptHistoryItem {
  id: string
  text: string
  time?: string
}

function PromptHistory({
  items,
  onSelect,
  emptyText = "No prompt history yet.",
  className,
}: {
  items: PromptHistoryItem[]
  onSelect?: (text: string) => void
  emptyText?: string
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  const term = query.trim().toLowerCase()
  const visible = term
    ? items.filter((item) => item.text.toLowerCase().includes(term))
    : items

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) setQuery("")
  }

  function pick(text: string) {
    onSelect?.(text)
    handleOpenChange(false)
  }

  return (
    <div data-slot="prompt-history" className={cn("inline-flex", className)}>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Prompt history"
              className="size-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:size-8"
            />
          }
        >
          <ClockCounterClockwise weight="light" aria-hidden />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80 max-w-[calc(100vw-1.5rem)] overscroll-contain p-0">
          <Command
            label="Prompt history"
            shouldFilter={false}
            className="rounded-lg shadow-none"
          >
            <CommandInput
              placeholder="Search prompt history…"
              aria-label="Search prompt history"
              value={query}
              onValueChange={setQuery}
            />
            <CommandList className="max-h-72 overflow-y-auto overscroll-contain">
              {items.length === 0 ? (
                <CommandEmpty>{emptyText}</CommandEmpty>
              ) : visible.length === 0 ? (
                <CommandEmpty>No prompts match.</CommandEmpty>
              ) : (
                <CommandGroup heading="History">
                  {visible.map((item) => (
                    <CommandItem
                      key={item.id}
                      value={item.text}
                      onSelect={() => pick(item.text)}
                      className="min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:translate-x-0.5 data-selected:translate-x-0.5 sm:min-h-9"
                    >
                      <span
                        className="min-w-0 flex-1 truncate"
                        title={item.text}
                      >
                        {item.text}
                      </span>
                      {item.time ? (
                        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                          {item.time}
                        </span>
                      ) : null}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { PromptHistory }
export type { PromptHistoryItem }
