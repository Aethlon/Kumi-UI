import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FileTreeNav } from "./file-tree-nav"
import type { FileTreeNode } from "./file-tree-nav.types"
import Example from "./examples/file-tree-nav"

const NODES: FileTreeNode[] = [
  {
    id: "src",
    label: "src",
    kind: "folder",
    count: 2,
    children: [
      { id: "app", label: "app.tsx", kind: "code" },
      { id: "pic", label: "pic.png", kind: "image" },
    ],
  },
  { id: "doc", label: "guide.md", kind: "doc" },
]

describe("FileTreeNav", () => {
  it("renders the example with the active file highlighted", () => {
    render(<Example />)
    const active = screen.getByRole("treeitem", { name: /button\.tsx/i })
    expect(active.getAttribute("aria-selected")).toBe("true")
    expect(active.getAttribute("aria-current")).toBe("true")
    expect(active.getAttribute("data-kind")).toBe("code")
    expect(screen.getByText("ACTIVE · BUTTON.TSX")).toBeTruthy()
  })

  it("activates files and emits onActiveChange", () => {
    const onActiveChange = vi.fn()
    render(<FileTreeNav nodes={NODES} onActiveChange={onActiveChange} />)
    fireEvent.click(screen.getByRole("treeitem", { name: /guide\.md/i }))
    expect(onActiveChange).toHaveBeenCalledWith(expect.objectContaining({ id: "doc", kind: "doc" }))
    expect(screen.getByRole("treeitem", { name: /guide\.md/i }).getAttribute("aria-selected")).toBe("true")
  })

  it("expands folders and moves with ArrowDown/ArrowLeft", () => {
    render(<FileTreeNav nodes={NODES} defaultExpandedIds={[]} />)
    expect(screen.queryByRole("treeitem", { name: /app\.tsx/i })).toBeNull()
    const src = screen.getByRole("treeitem", { name: /^src/i })
    fireEvent.keyDown(src, { key: "ArrowRight" })
    const app = screen.getByRole("treeitem", { name: /app\.tsx/i })
    expect(app).toBeTruthy()
    app.focus()
    fireEvent.keyDown(app, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("pic.png")
    const pic = screen.getByRole("treeitem", { name: /pic\.png/i })
    fireEvent.keyDown(pic, { key: "ArrowLeft" })
    expect(document.activeElement?.textContent).toContain("src")
  })

  it("exposes data-slot and renders kind codes", () => {
    const { container } = render(<FileTreeNav nodes={NODES} />)
    expect(container.querySelector('[data-slot="file-tree-nav"]')).toBeTruthy()
    expect(screen.getAllByText("CODE").length).toBeGreaterThan(0)
    expect(screen.getAllByText("IMAGE").length).toBeGreaterThan(0)
  })
})
