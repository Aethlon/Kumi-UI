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

  it("renders 44px rows with rotating caret, kind tags and a staggered list", () => {
    const { container } = render(<TreeInspector nodes={NODES} defaultExpandedIds={["root"]} />)
    const rootRow = screen.getByRole("treeitem", { name: /RootLayout/ })
    expect(rootRow.className).toContain("min-h-11")
    expect(rootRow.getAttribute("data-kind")).toBe("server")
    expect(rootRow.getAttribute("data-open")).toBe("true")
    expect(rootRow.getAttribute("aria-expanded")).toBe("true")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector('[role="tree"]')?.className).toContain("overscroll-contain")

    fireEvent.click(rootRow)
    expect(rootRow.getAttribute("aria-expanded")).toBe("false")
    expect(rootRow.querySelector("span")?.className).not.toContain("rotate-90")
  })

  it("search filters rows and the empty state names the query miss", () => {
    render(<TreeInspector nodes={NODES} defaultExpandedIds={["root"]} emptyLabel="No matching nodes." />)
    fireEvent.change(screen.getByLabelText("Filter tree nodes"), { target: { value: "dashboard" } })
    expect(screen.getByText("DashboardPage")).toBeTruthy()
    expect(screen.queryByText("RootLayout")).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Filter tree nodes"), { target: { value: "zzz-no-match" } })
    expect(screen.getByText("No matching nodes.")).toBeTruthy()
  })

  it("example and variants are wired", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("treeitem", { name: /Providers/ }))
    expect(treeInspectorVariants({ variant: "panel" })).toContain("bg-popover")
  })
})
