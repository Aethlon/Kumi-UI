import { FileExplorer } from "@/components/ui/file-explorer"

export default function FileExplorerDemo() {
  return (
    <FileExplorer
      defaultExpanded={["src", "src/components"]}
      defaultSelected="src/App.tsx"
      tree={[
        {
          name: "src",
          type: "folder",
          children: [
            { name: "App.tsx", type: "file" },
            {
              name: "components",
              type: "folder",
              children: [
                { name: "button.tsx", type: "file" },
                { name: "dialog.tsx", type: "file" },
              ],
            },
            { name: "index.css", type: "file" },
          ],
        },
        { name: "package.json", type: "file" },
      ]}
    />
  )
}
