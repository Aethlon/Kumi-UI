import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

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

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("gives the toggle a 44px touch target, press polish and animated count", () => {
      const { container } = render(<TreeTable columns={COLUMNS} nodes={NODES} />)
      const toggleButton = screen.getByRole("button", { name: "Expand Hall A" })
      expect(toggleButton.className).toContain("size-11")
      expect(toggleButton.className).toContain("active:scale-[0.98]")
      expect(container.querySelector(".s02-pop-in")?.textContent).toBe("1")
      const expandAll = screen.getByRole("button", { name: "Expand all" })
      expect(expandAll.className).toContain("min-h-11")
    })

    it("expands the whole subtree on a long press (Expand all stays the visible path)", () => {
      vi.useFakeTimers()
      const onExpandedChange = vi.fn()
      render(<TreeTable columns={COLUMNS} nodes={NODES} onExpandedChange={onExpandedChange} />)
      const toggleButton = screen.getByRole("button", { name: "Expand Hall A" })
      fireEvent.pointerDown(toggleButton, { button: 0, clientX: 4, clientY: 4 })
      expect(toggleButton.getAttribute("data-holding")).toBe("true")
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onExpandedChange).toHaveBeenCalledWith(["hall-a"])
      expect(screen.getByText("Reflow oven M2")).toBeTruthy()
      // The click that follows the committed hold is swallowed.
      fireEvent.click(toggleButton)
      expect(screen.getByText("Reflow oven M2")).toBeTruthy()
    })

    it("cancels the long press on drift and fires it on Shift+F10", () => {
      vi.useFakeTimers()
      const onExpandedChange = vi.fn()
      render(<TreeTable columns={COLUMNS} nodes={NODES} onExpandedChange={onExpandedChange} />)
      const toggleButton = screen.getByRole("button", { name: "Expand Hall A" })
      fireEvent.pointerDown(toggleButton, { button: 0, clientX: 4, clientY: 4 })
      fireEvent.pointerMove(toggleButton, { clientX: 20, clientY: 4 })
      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onExpandedChange).not.toHaveBeenCalled()

      fireEvent.keyDown(toggleButton, { key: "F10", shiftKey: true })
      expect(onExpandedChange).toHaveBeenCalledWith(["hall-a"])
    })
  })
})
