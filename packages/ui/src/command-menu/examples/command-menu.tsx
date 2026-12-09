import { CommandMenu } from "@kumi/ui/command-menu"

export default function CommandMenuDemo() {
  return (
    <CommandMenu
      actions={[
        { id: "gh", label: "Search GitHub pull requests", group: "Tools", shortcut: "⌘1" },
        { id: "lin", label: "Attach Linear issue context", group: "Tools", shortcut: "⌘2" },
        { id: "sql", label: "Inspect staging trace table", group: "Tools", shortcut: "⌘3" },
        { id: "run", label: "Replay last agent run", group: "Commands", shortcut: "R" },
        { id: "theme", label: "Switch surface contrast", group: "Commands", shortcut: "T" },
      ]}
    />
  )
}
