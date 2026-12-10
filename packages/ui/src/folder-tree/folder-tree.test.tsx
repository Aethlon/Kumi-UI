import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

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

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("applies press polish, 44px rows and animated counts", () => {
      const { container } = render(<FolderTree nodes={NODES} defaultExpandedIds={["src"]} />)
      const row = screen.getByRole("treeitem", { name: /^src/i })
      expect(row.className).toContain("active:scale-[0.98]")
      expect(row.className).toContain("min-h-11")
      expect(row.querySelector(".s02-pop-in")?.textContent).toBe("2")
      expect(container.querySelector('[data-slot="folder-tree"] .s02-list-in')).toBeTruthy()
    })

    it("fires onLongPress after a hold without selecting, and on Shift+F10", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const onSelect = vi.fn()
      render(<FolderTree nodes={NODES} defaultExpandedIds={["src"]} onLongPress={onLongPress} onSelect={onSelect} />)
      const row = screen.getByRole("treeitem", { name: /ui/i })
      fireEvent.pointerDown(row, { button: 0, clientX: 6, clientY: 6 })
      expect(row.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onLongPress).toHaveBeenCalledWith(expect.objectContaining({ id: "ui" }))
      fireEvent.click(row)
      expect(onSelect).not.toHaveBeenCalled()

      fireEvent.keyDown(row, { key: "F10", shiftKey: true })
      expect(onLongPress).toHaveBeenCalledTimes(2)
    })

    it("cancels the hold when the pointer moves past tolerance", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      render(<FolderTree nodes={NODES} defaultExpandedIds={["src"]} onLongPress={onLongPress} />)
      const row = screen.getByRole("treeitem", { name: /ui/i })
      fireEvent.pointerDown(row, { button: 0, clientX: 6, clientY: 6 })
      fireEvent.pointerMove(row, { clientX: 6, clientY: 22 })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onLongPress).not.toHaveBeenCalled()
      expect(row.getAttribute("data-holding")).toBeNull()
    })
  })
})
