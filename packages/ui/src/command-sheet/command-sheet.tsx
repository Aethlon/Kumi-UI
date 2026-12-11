import * as React from "react"
import { SearchIcon as MagnifyingGlass } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "../command/command"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../sheet/sheet"
import { commandSheetVariants, type CommandSheetVariantProps } from "./command-sheet.variants"
import type { CommandSheetCommand, CommandSheetProps } from "./command-sheet.types"

const DEFAULT_COMMANDS: CommandSheetCommand[] = [
  { id: "new-relay", label: "New relay", group: "Actions", shortcut: "Ctrl+N" },
  { id: "open-telemetry", label: "Open telemetry", group: "Navigation", shortcut: "Ctrl+T", keywords: "metrics signal" },
  { id: "search-messages", label: "Search messages", group: "Navigation", shortcut: "Ctrl+F" },
  { id: "toggle-theme", label: "Toggle theme", group: "Actions", shortcut: "Ctrl+L", keywords: "dark light appearance" },
  { id: "export-view", label: "Export current view", group: "Actions", keywords: "csv download" },
]

function CommandSheet({
  commands,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  triggerLabel = "Search commands",
  placeholder = "Type a command or search...",
  side = "bottom",
  id,
  className,
  variant,
  size,
}: CommandSheetProps & CommandSheetVariantProps) {
  const all = commands ?? DEFAULT_COMMANDS
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen

  function setOpen(next: boolean) {
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const groups = React.useMemo(() => {
    const map = new Map<string, CommandSheetCommand[]>()
    for (const command of all) {
      const key = command.group ?? "Commands"
      map.set(key, [...(map.get(key) ?? []), command])
    }
    return [...map.entries()]
  }, [all])

  function handleSelect(command: CommandSheetCommand) {
    onSelect?.(command.id, command)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            data-slot="command-sheet"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            className={cn(commandSheetVariants({ variant, size }), "max-sm:min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        <MagnifyingGlass size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="min-w-0 truncate">{triggerLabel}</span>
      </SheetTrigger>
      <SheetContent side={side} showCloseButton={false} className="gap-0 overflow-hidden p-0 data-[side=bottom]:max-h-[85vh] data-[side=top]:max-h-[85vh]">
        <SheetHeader className="sr-only">
          <SheetTitle>Command palette</SheetTitle>
          <SheetDescription>Search for a command to run.</SheetDescription>
        </SheetHeader>
        <Command className="rounded-none border-0 shadow-none">
          <CommandInput className="h-11" placeholder={placeholder} aria-label="Search commands" />
          <CommandList>
            <CommandEmpty>No matching commands</CommandEmpty>
            {groups.map(([group, items]) => (
              <CommandGroup key={group} heading={group}>
                {items.map((command) => (
                  <CommandItem
                    key={command.id}
                    value={`${command.label} ${command.keywords ?? ""} ${group}`}
                    onSelect={() => handleSelect(command)}
                    className="min-h-10 max-sm:min-h-11"
                  >
                    {command.icon}
                    <span className="min-w-0 flex-1 truncate">{command.label}</span>
                    {command.shortcut ? <CommandShortcut>{command.shortcut}</CommandShortcut> : null}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </SheetContent>
    </Sheet>
  )
}

export { CommandSheet }
