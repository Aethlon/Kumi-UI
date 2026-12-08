import { DiffViewer } from "@/components/ui/diff-viewer"

const DIFF = [
  "@@ -1,3 +1,3 @@",
  " export function theme() {",
  '-  return "instrument-sans"',
  '+  return "inter"',
  " }",
].join("\n")

export default function DiffViewerDemo() {
  return <DiffViewer filename="src/fonts.ts" code={DIFF} />
}
