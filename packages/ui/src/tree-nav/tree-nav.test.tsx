import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TreeNav } from "./tree-nav"
import type { TreeNavNode } from "./tree-nav.types"
import Example from "./examples/tree-nav"

const NODES: TreeNavNode[] = [
  {
    id: "root",
    label: "Root",
    children: [
      { id: "child-a", label: "Child A" },
      { id: "child-b", label: "Child B", children: [{ id: "leaf", label: "Leaf" }] },
    ],
  },
  { id: "solo", label: "Solo" },
]

describe("TreeNav", () => {
  it("renders the example with the first branch expanded", () => {
    render(<Example />)
    const tree = screen.getByRole("tree", { name: "Navigation tree" })
    expect(tree).toBeTruthy()
    expect(screen.getByRole("treeitem", { name: /overview/i })).toBeTruthy()
    expect(screen.getByRole("treeitem", { name: /workspace/i }).getAttribute("aria-expanded")).toBe("true")
  })

  it("expands and collapses branches on click and selects rows", () => {
    const onSelect = vi.fn()
    const onExpandedChange = vi.fn()
    render(<TreeNav nodes={NODES} defaultExpandedIds={[]} onSelect={onSelect} onExpandedChange={onExpandedChange} />)
    expect(screen.queryByRole("treeitem", { name: /child a/i })).toBeNull()
    fireEvent.click(screen.getByRole("treeitem", { name: /root/i }))
    expect(onExpandedChange).toHaveBeenCalledWith(["root"])
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "root" }))
    expect(screen.getByRole("treeitem", { name: /child a/i })).toBeTruthy()
  })

  it("marks the selected row with aria-selected", () => {
    render(<TreeNav nodes={NODES} defaultSelectedId="solo" />)
    expect(screen.getByRole("treeitem", { name: /solo/i }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("treeitem", { name: /root/i }).getAttribute("aria-selected")).toBe("false")
  })

  it("moves focus with ArrowDown/ArrowRight from the focused row", () => {
    render(<TreeNav nodes={NODES} />)
    const childA = screen.getByRole("treeitem", { name: /child a/i })
    childA.focus()
    fireEvent.keyDown(childA, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("Child B")
    const childB = screen.getByRole("treeitem", { name: /child b/i })
    fireEvent.keyDown(childB, { key: "ArrowRight" })
    expect(screen.getByRole("treeitem", { name: /leaf/i })).toBeTruthy()
    fireEvent.keyDown(childB, { key: "ArrowLeft" })
    expect(screen.queryByRole("treeitem", { name: /leaf/i })).toBeNull()
  })

  it("keeps a single tab stop and honors disabled rows", () => {
    const { container } = render(<TreeNav nodes={NODES} />)
    expect(container.querySelector('[data-slot="tree-nav"]')).toBeTruthy()
    const tabbable = container.querySelectorAll('[data-tree-item][tabindex="0"]')
    expect(tabbable.length).toBe(1)
    render(<TreeNav nodes={[{ id: "x", label: "Locked", disabled: true }]} />)
    expect((screen.getByRole("treeitem", { name: /locked/i }) as HTMLButtonElement).disabled).toBe(true)
  })
})
