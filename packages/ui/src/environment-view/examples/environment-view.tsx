import * as React from "react"

import { EnvironmentView, type EnvironmentVariable } from "@kumi/ui/environment-view"

const VARIABLES: EnvironmentVariable[] = [
  { key: "NODE_ENV", value: "production", description: "Runtime mode for the run" },
  { key: "RUN_WORKSPACE", value: "run/A101", description: "Isolated branch workspace" },
  { key: "SANDBOX_TOKEN", value: "sbx_live_9f27ac", secret: true, description: "Short-lived sandbox credential" },
  { key: "MODEL", value: "muse-ember-1.1", description: "Pinned model for this run" },
]

export default function EnvironmentViewExample() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)

  return (
    <div className="flex w-full flex-col gap-3">
      <EnvironmentView variables={VARIABLES} onCopy={(key) => setLastCopied(key)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        COPIED / {lastCopied ?? "NONE"}
      </p>
    </div>
  )
}
