import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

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


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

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

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("applies press polish, 44px rows and animated counts", () => {
      const { container } = render(<FileTreeNav nodes={NODES} />)
      const row = screen.getByRole("treeitem", { name: /^src/i })
      expect(row.className).toContain("active:scale-[0.98]")
      expect(row.className).toContain("duration-[120ms]")
      expect(row.className).toContain("min-h-11")
      expect(container.querySelector('[data-slot="file-tree-nav"] .s02-list-in')).toBeTruthy()
      expect(row.querySelector(".s02-pop-in")?.textContent).toBe("2")
    })

    it("stages branch reveals with grid rows instead of mounting instantly", () => {
      const { container } = render(<FileTreeNav nodes={NODES} defaultExpandedIds={[]} />)
      const group = container.querySelector('[data-slot="file-tree-nav-group"]') as HTMLElement
      expect(group.style.gridTemplateRows).toBe("0fr")
      expect(group.getAttribute("data-open")).toBeNull()
      expect(group.hasAttribute("inert")).toBe(true)

      fireEvent.click(screen.getByRole("treeitem", { name: /^src/i }))
      expect(group.style.gridTemplateRows).toBe("1fr")
      expect(group.getAttribute("data-open")).toBe("true")
    })

    it("marks the active row with a brand bar beside the printed label", () => {
      render(<FileTreeNav nodes={NODES} defaultActiveId="doc" />)
      const row = screen.getByRole("treeitem", { name: /guide\.md/i })
      const bar = row.querySelector('span[class*="inset-y-1.5"]')
      expect(bar?.className).toContain("bg-brand")
    })

    it("fires onLongPress after a 500ms hold without activating the row", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      const onActiveChange = vi.fn()
      render(<FileTreeNav nodes={NODES} onLongPress={onLongPress} onActiveChange={onActiveChange} />)
      const row = screen.getByRole("treeitem", { name: /guide\.md/i })
      fireEvent.pointerDown(row, { button: 0, clientX: 6, clientY: 6 })
      expect(row.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onLongPress).toHaveBeenCalledWith(expect.objectContaining({ id: "doc" }))
      fireEvent.click(row)
      expect(onActiveChange).not.toHaveBeenCalled()
    })

    it("living example cycles the active file every 2.6s", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      render(<Example />)
      motionSpy.mockRestore()
      expect(screen.getByText("ACTIVE · BUTTON.TSX")).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("ACTIVE · THEME.CSS")).toBeTruthy()
    })

    it("cancels the hold on pointer drift and Escape, fires on Shift+F10", () => {
      vi.useFakeTimers()
      const onLongPress = vi.fn()
      render(<FileTreeNav nodes={NODES} onLongPress={onLongPress} />)
      const row = screen.getByRole("treeitem", { name: /guide\.md/i })
      fireEvent.pointerDown(row, { button: 0, clientX: 6, clientY: 6 })
      fireEvent.pointerMove(row, { clientX: 24, clientY: 6 })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onLongPress).not.toHaveBeenCalled()

      fireEvent.pointerDown(row, { button: 0, clientX: 6, clientY: 6 })
      fireEvent.keyDown(row, { key: "Escape" })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onLongPress).not.toHaveBeenCalled()

      fireEvent.keyDown(row, { key: "F10", shiftKey: true })
      expect(onLongPress).toHaveBeenCalledTimes(1)
    })
  })
})
