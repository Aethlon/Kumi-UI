import { useState } from "react"

import { Chip } from "@/components/ui/chip"

export default function ChipDemo() {
  const [tags, setTags] = useState(["telemetry", "grid", "relay-0420"])
  const [pinned, setPinned] = useState(true)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip variant="brand" selected={pinned} onRemove={() => setPinned(false)}>
        pinned
      </Chip>
      {tags.map((tag) => (
        <Chip key={tag} onRemove={() => setTags((t) => t.filter((x) => x !== tag))}>
          {tag}
        </Chip>
      ))}
      <Chip variant="outline">outline</Chip>
    </div>
  )
}
