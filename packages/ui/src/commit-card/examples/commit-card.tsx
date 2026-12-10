import * as React from "react"

import { CommitCard } from "@kumi/ui/commit-card"

const COMMITS = [
  { sha: "a013f9c", message: "feat(diff): add gutter-numbered diff viewer", author: "Jenit Patel", date: "2h ago", additions: 148, deletions: 22, verified: true },
  { sha: "7be21d0", message: "fix(theme): keep obsidian matte in light mode", author: "Mina Rao", date: "5h ago", additions: 9, deletions: 14 },
  { sha: "c44ab81", message: "docs(agents): document patch view copy flow", author: "Jenit Patel", date: "1d ago", additions: 41, deletions: 4, verified: true },
]

export default function CommitCardDemo() {
  const [selected, setSelected] = React.useState("a013f9c")

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      {COMMITS.map((commit) => (
        <CommitCard key={commit.sha} {...commit} onSelect={setSelected} />
      ))}
      <p aria-live="polite" className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Selected · {selected}
      </p>
    </div>
  )
}
