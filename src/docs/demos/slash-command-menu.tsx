import { SlashCommandMenu } from "@/components/ui/slash-command-menu"

export default function SlashCommandMenuDemo() {
  return (
    <SlashCommandMenu
      commands={[
        { id: "deploy", label: "Deploy relay", description: "Ship current build", shortcut: "⌘D" },
        { id: "test", label: "Run tests", description: "Full suite" },
        { id: "compact", label: "Compact context", description: "Summarize older turns" },
      ]}
    />
  )
}
