/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TreeView, type TreeNode } from "./tree-view"
import Example from "./examples/tree-view"

const Story = () => <Example />

const NODES: TreeNode[] = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "app", label: "App.tsx" },
      { id: "lib", label: "lib", children: [{ id: "utils", label: "utils.ts" }] },
    ],
  },
  { id: "pkg", label: "package.json" },
]

describe("tree-view", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("applies press polish and 44px rows", () => {
    render(<TreeView nodes={NODES} defaultExpanded={["src"]} />)
    const row = screen.getByRole("treeitem", { name: /App\.tsx/ })
    expect(row.className).toContain("active:scale-[0.98]")
    expect(row.className).toContain("min-h-11")
  })

  it("fires onLongPress after a hold and swallows the following click", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const onSelect = vi.fn()
    render(<TreeView nodes={NODES} defaultExpanded={["src"]} onLongPress={onLongPress} onSelect={onSelect} />)
    const row = screen.getByRole("treeitem", { name: /App\.tsx/ })
    fireEvent.pointerDown(row, { button: 0, clientX: 4, clientY: 4 })
    expect(row.getAttribute("data-holding")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onLongPress).toHaveBeenCalledWith("app", expect.objectContaining({ id: "app" }))
    fireEvent.click(row)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it("cancels on release before the threshold and via Shift+F10 fires", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    render(<TreeView nodes={NODES} defaultExpanded={["src"]} onLongPress={onLongPress} />)
    const row = screen.getByRole("treeitem", { name: /App\.tsx/ })
    fireEvent.pointerDown(row, { button: 0, clientX: 4, clientY: 4 })
    fireEvent.pointerUp(row)
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(onLongPress).not.toHaveBeenCalled()

    fireEvent.keyDown(row, { key: "F10", shiftKey: true })
    expect(onLongPress).toHaveBeenCalledTimes(1)
  })

  it("marks the selected row with data-selected and a brand indicator", () => {
    const { container } = render(<TreeView nodes={NODES} defaultExpanded={["src"]} defaultSelected="app" />)
    const row = screen.getByRole("treeitem", { name: /App\.tsx/ })
    expect(row.getAttribute("data-selected")).toBe("true")
    expect(row.className).toContain("focus-visible:ring-3")
    expect(container.querySelector('[data-slot="tree-view-selection-indicator"]')?.className).toContain(
      "bg-brand",
    )
    expect(screen.getByRole("treeitem", { name: /^src/ }).getAttribute("data-selected")).toBeNull()
  })

  it("living example carries the autoplay hook", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
  })

  it("expands a folder on click with an animated group", () => {
    const { container } = render(<TreeView nodes={NODES} />)
    expect(screen.queryByRole("treeitem", { name: /App\.tsx/ })).toBeNull()
    fireEvent.click(screen.getByRole("treeitem", { name: /^src/ }))
    expect(screen.getByRole("treeitem", { name: /App\.tsx/ })).toBeTruthy()
    expect(container.querySelector('[data-slot="tree-view"] .s02-list-in')).toBeTruthy()
    expect(container.querySelector('[data-slot="tree-view"] [role="group"]')?.getAttribute("data-open")).toBe("")
  })
})
