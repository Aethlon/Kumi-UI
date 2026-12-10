import * as React from "react"

import { SandboxPanel, type SandboxNetwork } from "@kumi/ui/sandbox-panel"

export default function SandboxPanelExample() {
  const [network, setNetwork] = React.useState<SandboxNetwork>("isolated")

  return (
    <div className="flex w-full flex-col gap-3">
      <SandboxPanel
        name="Builder sandbox"
        environment="ephemeral · branch run/A101"
        cpuLimit="2 CPU"
        memoryLimit="4 GiB"
        diskLimit="10 GiB"
        timeoutMinutes={30}
        network={network}
        onNetworkChange={setNetwork}
        allowedTools={["read_file", "edit_file", "run_tests"]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        NETWORK / {network.toUpperCase()} · 3 TOOLS ALLOWED
      </p>
    </div>
  )
}
