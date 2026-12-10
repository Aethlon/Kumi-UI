import { TreeTable, type TreeTableNode } from "@kumi/ui/tree-table"

const NODES: TreeTableNode[] = [
  {
    id: "hall-a",
    label: "Hall A",
    values: { kind: "Area", devices: "12" },
    children: [
      {
        id: "oven",
        label: "Reflow oven M2",
        values: { kind: "Device", devices: "\u2014" },
        children: [
          { id: "zones", label: "Heating zones", values: { kind: "Subsystem", devices: "8" } },
          { id: "belt", label: "Conveyor belt", values: { kind: "Subsystem", devices: "1" } },
        ],
      },
      { id: "press", label: "Press station 9", values: { kind: "Device", devices: "\u2014" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    values: { kind: "Area", devices: "7" },
    children: [{ id: "lathe", label: "Lathe spindle S2", values: { kind: "Device", devices: "\u2014" } }],
  },
]

export function TreeTableExample() {
  return (
    <TreeTable
      caption="Plant hierarchy"
      columns={[
        { key: "label", label: "Node" },
        { key: "kind", label: "Kind" },
        { key: "devices", label: "Count", align: "right" },
      ]}
      nodes={NODES}
      defaultExpandedIds={["hall-a"]}
    />
  )
}

export default TreeTableExample
