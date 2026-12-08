import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { CommandTrigger } from "@/components/ui/command-trigger"

export default function CommandTriggerDemo() {
  return (
    <div className="w-full max-w-sm">
      <CommandTrigger placeholder="Search commands…">
        <Command>
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem>Deploy relay</CommandItem>
              <CommandItem>Pause telemetry</CommandItem>
              <CommandItem>Purge logs</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Navigate">
              <CommandItem>Open run dashboard</CommandItem>
              <CommandItem>View token usage</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandTrigger>
      <p className="pt-3 text-sm font-normal text-muted-foreground">
        Click the field, or press the shortcut shown on it, to open the palette.
      </p>
    </div>
  )
}
