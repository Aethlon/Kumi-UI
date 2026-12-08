import { MarkdownRenderer } from "@/components/ui/markdown-renderer"

const CONTENT = [
  "## Result",
  "Consolidated the settings layout into **one shell** using existing tokens.",
  "",
  "- Reused `Field` and `SegmentedControl`",
  "- Removed 3 duplicate panels",
  "",
  "```tsx",
  "export const accent = tokens.brand",
  "```",
  "",
  "See [the guide](https://example.com) for details.",
].join("\n")

export default function MarkdownRendererDemo() {
  return <MarkdownRenderer content={CONTENT} />
}
