import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TreeChart, type TreeChartNode } from "./tree-chart"

const data: TreeChartNode[] = [
  {
    id: "src",
    label: "src",
    value: 128,
    children: [
      {
        id: "ui",
        label: "ui",
        sublabel: "components",
        value: 86,
        children: [
          { id: "button", label: "button.tsx", value: 12 },
          { id: "dialog", label: "dialog.tsx", value: 20 },
        ],
      },
      { id: "lib", label: "lib.ts", value: 42 },
    ],
  },
]

describe("TreeChart", () => {
  it("renders the tree with values in dotmatrix type", () => {
    render(<TreeChart data={data} />)
    expect(screen.getByRole("treeitem", { name: /button\.tsx/ })).toBeTruthy()
    expect(screen.getByText("12")).toBeTruthy()
  })

  it("collapses and expands a branch via the toggle", () => {
    render(<TreeChart data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Collapse ui" }))
    expect(screen.queryByRole("treeitem", { name: /button\.tsx/ })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Expand ui" }))
    expect(screen.getByRole("treeitem", { name: /button\.tsx/ })).toBeTruthy()
  })

  it("selects a leaf and reports it", () => {
    const onSelectionChange = vi.fn()
    render(<TreeChart data={data} onSelectionChange={onSelectionChange} />)
    fireEvent.click(screen.getByRole("treeitem", { name: /dialog\.tsx/ }))
    expect(onSelectionChange).toHaveBeenCalledWith(
      "dialog",
      expect.objectContaining({ label: "dialog.tsx" }),
    )
    expect(
      screen.getByRole("treeitem", { name: /dialog\.tsx/ }).getAttribute("aria-selected"),
    ).toBe("true")
  })

  it("renders an empty state with no data", () => {
    render(<TreeChart data={[]} />)
    expect(screen.getByText("No tree data.")).toBeTruthy()
  })
})
