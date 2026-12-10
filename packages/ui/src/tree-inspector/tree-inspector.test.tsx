import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TreeInspector } from "./tree-inspector"
import { treeInspectorVariants } from "./tree-inspector.variants"
import Example from "./examples/tree-inspector"

const NODES = [
  { id: "root", label: "RootLayout", kind: "server", children: [
    { id: "page", label: "DashboardPage", kind: "server", meta: "3.2ms" },
  ]},
]

describe("TreeInspector", () => {
  it("expands, selects, and reports the node", () => {
    const onSelectNode = vi.fn()
    render(<TreeInspector nodes={NODES} onSelectNode={onSelectNode} defaultExpandedIds={[]} />)
    fireEvent.click(screen.getByRole("treeitem", { name: /RootLayout/ }))
    expect(onSelectNode).toHaveBeenCalled()
    expect(screen.getByText("3.2ms")).toBeTruthy()
    expect(screen.getByText(/SELECTED \/ root/)).toBeTruthy()
  })

  it("supports arrow-key navigation between rows", () => {
    render(<TreeInspector nodes={NODES} defaultExpandedIds={["root"]} />)
    const first = screen.getByRole("treeitem", { name: /RootLayout/ })
    first.focus()
    fireEvent.keyDown(first, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("DashboardPage")
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "ArrowLeft" })
    expect(document.activeElement?.textContent).toContain("RootLayout")
  })

  it("example and variants are wired", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("treeitem", { name: /Providers/ }))
    expect(treeInspectorVariants({ variant: "panel" })).toContain("bg-popover")
  })
})
