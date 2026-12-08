import { Terminal } from "@/components/ui/terminal"

export default function TerminalDemo() {
  return (
    <Terminal
      title="kumi — zsh"
      lines={[
        { type: "command", text: "kumi run --agent builder" },
        { type: "output", text: "Decomposed into 5 steps · plan ready" },
        { type: "command", text: "kumi deploy --relay RELAY-0420" },
        { type: "output", text: "✓ deployed in 2.4s" },
        { type: "error", text: "warning: RELAY-B77C heartbeat missed" },
      ]}
    />
  )
}
