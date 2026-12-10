import * as React from "react"

import { RepoPanel } from "@kumi/ui/repo-panel"

export default function RepoPanelExample() {
  const [branch, setBranch] = React.useState("main")
  const [opened, setOpened] = React.useState(false)

  return (
    <div className="flex w-full flex-col gap-3">
      <RepoPanel
        owner="Aethlon"
        name="Kumi-UI"
        description="Obsidian component library for agentic interfaces"
        defaultBranch="main"
        branch={branch}
        onBranchChange={setBranch}
        onOpen={() => setOpened(true)}
        branches={[
          { name: "main", commits: 1482 },
          { name: "run/A101", commits: 14 },
          { name: "feat/delegate-picker", commits: 7 },
          { name: "docs/agents", commits: 3 },
          { name: "chore/lockfile", commits: 1 },
        ]}
        filesCount={974}
        commits={1482}
        language="TypeScript"
        visibility="public"
        updatedAt="2h ago"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        BRANCH / {branch.toUpperCase()}
        {opened ? " · REPO OPENED" : ""}
      </p>
    </div>
  )
}
