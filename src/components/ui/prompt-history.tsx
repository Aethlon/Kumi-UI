import * as React from "react"
import { ClockCounterClockwise } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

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
            />
          }
        >
          <ClockCounterClockwise weight="light" aria-hidden />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80 p-0">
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
            <CommandList>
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
