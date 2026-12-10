import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FolderTree } from "./folder-tree"
import type { FolderTreeNode } from "./folder-tree.types"
import Example from "./examples/folder-tree"

const NODES: FolderTreeNode[] = [
  {
    id: "src",
    label: "src",
    count: 2,
    children: [
      { id: "ui", label: "ui", count: 40 },
      { id: "lib", label: "lib" },
    ],
  },
  { id: "assets", label: "assets" },
]

describe("FolderTree", () => {
  it("renders the example with counts and the first folder expanded", () => {
    render(<Example />)
    expect(screen.getByRole("tree", { name: "Folders" })).toBeTruthy()
    expect(screen.getByRole("treeitem", { name: /tokens/i })).toBeTruthy()
    expect(screen.getAllByText("24").length).toBeGreaterThan(0)
  })

  it("expands folders on click and emits selection", () => {
    const onSelect = vi.fn()
    render(<FolderTree nodes={NODES} defaultExpandedIds={[]} onSelect={onSelect} />)
    expect(screen.queryByRole("treeitem", { name: /ui/i })).toBeNull()
    fireEvent.click(screen.getByRole("treeitem", { name: /src/i }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "src" }))
    expect(screen.getByRole("treeitem", { name: /ui/i })).toBeTruthy()
  })

  it("supports ArrowDown/ArrowRight keyboard movement", () => {
    render(<FolderTree nodes={NODES} defaultExpandedIds={["src"]} />)
    const ui = screen.getByRole("treeitem", { name: /ui/i })
    ui.focus()
    fireEvent.keyDown(ui, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("lib")
    const src = screen.getByRole("treeitem", { name: /^src/i })
    fireEvent.keyDown(src, { key: "ArrowLeft" })
    expect(screen.queryByRole("treeitem", { name: /ui/i })).toBeNull()
  })

  it("marks the active folder and exposes data-slot", () => {
    const { container } = render(<FolderTree nodes={NODES} defaultSelectedId="assets" />)
    expect(screen.getByRole("treeitem", { name: /assets/i }).getAttribute("aria-selected")).toBe("true")
    expect(container.querySelector('[data-slot="folder-tree"]')).toBeTruthy()
  })
})
