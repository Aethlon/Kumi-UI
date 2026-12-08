import { Terminal } from "@kumi/ui/terminal"
import { useDemoValues } from "@kumi/ui/playground"

type TerminalValues = { branch: string; showCursor: boolean }

export default function TerminalDemo() {
  const v = useDemoValues<TerminalValues>("terminal")

  return (
    <Terminal
      title="kumi — zsh"
      branch={v.branch}
      showCursor={v.showCursor}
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
