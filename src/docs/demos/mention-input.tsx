import { MentionInput } from "@/components/ui/mention-input"

export default function MentionInputDemo() {
  return (
    <MentionInput
      mentions={[
        { id: "settings", label: "settings.tsx", detail: "~/src/settings.tsx" },
        { id: "tokens", label: "tokens.css", detail: "~/src/styles" },
        { id: "relay", label: "RELAY-0420", detail: "grid channel" },
      ]}
      placeholder="Reference a file with @…"
    />
  )
}
