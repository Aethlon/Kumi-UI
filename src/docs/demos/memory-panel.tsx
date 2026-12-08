import { MemoryPanel } from "@/components/ui/memory-panel"

export default function MemoryPanelDemo() {
  return (
    <MemoryPanel
      groups={[
        {
          category: "Preferences",
          items: [
            { id: "pref-matte", text: "Prefers matte surfaces; teal only for live state.", time: "2D AGO" },
            { id: "pref-short", text: "Short answers unless the task needs depth.", time: "1D AGO" },
          ],
        },
        {
          category: "Projects",
          items: [
            { id: "proj-atlas", text: "Atlas repo: settings consolidated into one shell.", time: "5H AGO" },
            { id: "proj-deploy", text: "Deploys land on Fridays after the freeze lifts.", time: "3D AGO" },
          ],
        },
        {
          category: "People",
          items: [
            { id: "people-jen", text: "Jen owns the token system and reviews motion.", time: "4D AGO" },
          ],
        },
      ]}
    />
  )
}
