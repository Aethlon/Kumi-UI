import { GroupedTable, type GroupedTableGroup } from "@kumi/ui/grouped-table"

const GROUPS: GroupedTableGroup[] = [
  {
    id: "hall-a",
    label: "Hall A",
    meta: "2 devices",
    rows: [
      { id: "r1", values: { name: "Reflow oven M2", status: "Online", uptime: "99.2%" } },
      { id: "r2", values: { name: "Press station 9", status: "Standby", uptime: "61.8%" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    meta: "1 device",
    rows: [{ id: "r3", values: { name: "Lathe spindle S2", status: "Online", uptime: "87.4%" } }],
  },
]

export function GroupedTableExample() {
  return (
    <GroupedTable
      caption="Relays by hall \u00b7 headers collapse"
      columns={[
        { key: "name", label: "Name" },
        { key: "status", label: "Status" },
        { key: "uptime", label: "Uptime", align: "right" },
      ]}
      groups={GROUPS}
      defaultCollapsedIds={["hall-b"]}
    />
  )
}

export default GroupedTableExample
