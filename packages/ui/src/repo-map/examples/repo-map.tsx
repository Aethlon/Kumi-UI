import { RepoMap } from "@kumi/ui/repo-map"

export default function RepoMapDemo() {
  return (
    <RepoMap
      files={[
        { path: "packages/ui/src/agent-inbox/agent-inbox.tsx", lines: 240, agent: "Atlas", edited: true },
        { path: "packages/tokens/src/themes/dark.css", lines: 75, agent: "Docs", edited: true },
        { path: "packages/ui/src/search-input/search-input.tsx", lines: 110 },
        { path: "packages/ui/src/data-table/data-table.tsx", lines: 260 },
        { path: "apps/docs/src/Viewer.tsx", lines: 320 },
        { path: "packages/ui/src/button/button.tsx", lines: 60 },
      ]}
    />
  )
}
