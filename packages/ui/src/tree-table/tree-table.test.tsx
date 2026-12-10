import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TreeTable } from "./tree-table"

const COLUMNS = [
  { key: "label", label: "Node" },
  { key: "kind", label: "Kind" },
]
const NODES = [
  {
    id: "hall-a",
    label: "Hall A",
    values: { kind: "Area" },
    children: [{ id: "oven", label: "Reflow oven M2", values: { kind: "Device" } }],
  },
]

describe("TreeTable", () => {
  it("expands a collapsed node on toggle", () => {
    const onExpandedChange = vi.fn()
    render(<TreeTable columns={COLUMNS} nodes={NODES} onExpandedChange={onExpandedChange} />)
    expect(screen.queryByText("Reflow oven M2")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Expand Hall A" }))
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    expect(onExpandedChange).toHaveBeenCalledWith(["hall-a"])
  })

  it("supports expand all and collapse all", () => {
    render(<TreeTable columns={COLUMNS} nodes={NODES} />)
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }))
    expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Collapse all" }))
    expect(screen.queryByText("Reflow oven M2")).toBeNull()
  })

  it("renders the empty state in a data-slot wrapper", () => {
    const { container } = render(<TreeTable columns={COLUMNS} nodes={[]} />)
    expect(screen.getByText("No rows.")).toBeTruthy()
    expect(container.querySelector('[data-slot="tree-table"]')).toBeTruthy()
  })
})
