import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

export default function CommandDemo() {
  return (
    <Command className="max-w-md rounded-2xl bg-popover shadow-[var(--shadow-surface)]">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem>Deploy relay</CommandItem>
          <CommandItem>Pause telemetry</CommandItem>
          <CommandItem>Purge logs</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Danger">
          <CommandItem>Delete relay</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
