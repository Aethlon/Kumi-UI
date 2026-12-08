import { TreeView } from "@/components/ui/tree-view"

export default function TreeViewDemo() {
  return (
    <TreeView
      defaultExpanded={["src"]}
      defaultSelected="app"
      nodes={[
        {
          id: "src",
          label: "src",
          children: [
            { id: "app", label: "App.tsx" },
            { id: "lib", label: "lib", children: [{ id: "utils", label: "utils.ts" }] },
          ],
        },
        { id: "pkg", label: "package.json" },
      ]}
    />
  )
}
