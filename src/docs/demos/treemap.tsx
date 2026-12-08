import { Treemap } from "@/components/ui/treemap"

export default function TreemapDemo() {
  return (
    <Treemap
      title="Context by source"
      items={[
        { label: "Files", value: 25600 },
        { label: "Conversation", value: 15400 },
        { label: "Memory", value: 17900 },
        { label: "Tools", value: 9500 },
        { label: "System", value: 4200 },
      ]}
    />
  )
}
