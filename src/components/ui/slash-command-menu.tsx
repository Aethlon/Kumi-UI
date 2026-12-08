import * as React from "react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { cn } from "@/lib/utils"

interface SlashCommand {
  id: string
  label: string
  description?: string
  shortcut?: string
}

function SlashCommandMenu({
  commands,
  onSelect,
  placeholder = "Type a command…",
  className,
}: {
  commands: SlashCommand[]
  onSelect?: (command: SlashCommand) => void
  placeholder?: string
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const visible = commands.filter((command) =>
    command.label.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div
      data-slot="slash-command-menu"
      className={cn("w-full max-w-sm overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]", className)}
    >
      <Command label="Slash commands" shouldFilter={false}>
        <CommandInput
          placeholder={placeholder}
          value={query}
          onValueChange={setQuery}
          className="font-dotmatrix"
        />
        <CommandList>
          <CommandEmpty>No commands found.</CommandEmpty>
          <CommandGroup heading="Commands">
            {visible.map((command) => (
              <CommandItem
                key={command.id}
                value={`${command.label} ${command.description ?? ""}`}
                onSelect={() => {
                  onSelect?.(command)
                  setQuery("")
                }}
              >
                <span className="font-dotmatrix text-brand">/{command.id}</span>
                <span className="min-w-0 flex-1 truncate">
                  {command.label}
                  {command.description ? (
                    <span className="text-muted-foreground"> · {command.description}</span>
                  ) : null}
                </span>
                {command.shortcut ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">
                    {command.shortcut}
                  </span>
                ) : null}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  )
}

export { SlashCommandMenu }
export type { SlashCommand }
