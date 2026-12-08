import { InlineDiff, type InlineDiffSegment } from "@/components/ui/inline-diff"

const SEGMENTS: InlineDiffSegment[] = [
  { kind: "same", text: "The quick " },
  { kind: "del", text: "brown fox" },
  { kind: "add", text: "red panda" },
  { kind: "same", text: " jumps over the " },
  { kind: "del", text: "lazy dog" },
  { kind: "add", text: "sleeping cat" },
  { kind: "same", text: ", then settles into the shade." },
]

export default function InlineDiffDemo() {
  return <InlineDiff segments={SEGMENTS} interactive />
}
