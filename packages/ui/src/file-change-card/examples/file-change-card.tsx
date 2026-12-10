import * as React from "react"

import { FileChangeCard } from "@kumi/ui/file-change-card"

const FILES = [
  { path: "packages/ui/src/theme.ts", status: "modified" as const, additions: 12, deletions: 3, language: "TypeScript" },
  { path: "apps/docs/src/pages/AgentGallery.tsx", status: "added" as const, additions: 48, deletions: 0, language: "TSX" },
  { path: "docs/old-guide.mdx", status: "deleted" as const, additions: 0, deletions: 96, language: "MDX" },
]

export default function FileChangeCardDemo() {
  const [selected, setSelected] = React.useState("packages/ui/src/theme.ts")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      {FILES.map((file) => (
        <FileChangeCard
          key={file.path}
          {...file}
          selected={selected === file.path}
          onSelect={setSelected}
        />
      ))}
      <p aria-live="polite" className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Selected · {selected}
      </p>
    </div>
  )
}
