import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ComponentTree } from "./component-tree"
import { componentTreeVariants } from "./component-tree.variants"
import Example from "./examples/component-tree"

const NODES = [
  { id: "app", name: "App", filePath: "src/App.tsx", propsCount: 0, renderCount: 1, children: [
    { id: "page", name: "CheckoutPage", filePath: "src/pages/CheckoutPage.tsx", propsCount: 5, renderCount: 2 },
  ]},
]

describe("ComponentTree", () => {
  it("shows props/render meta and expands children", () => {
    const onSelectNode = vi.fn()
    render(<ComponentTree nodes={NODES} onSelectNode={onSelectNode} defaultExpandedIds={[]} />)
    fireEvent.click(screen.getByRole("treeitem", { name: /App/ }))
    expect(screen.getAllByText(/5 PROPS/).length).toBeGreaterThan(0)
    expect(screen.getByText("×2")).toBeTruthy()
    expect(onSelectNode).toHaveBeenCalled()
    expect(screen.getByText("CheckoutPage")).toBeTruthy()
    expect(screen.getByRole("treeitem", { name: /App/ }).getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("treeitem", { name: /App/ }).getAttribute("data-open")).toBe("true")
    expect(screen.getByRole("treeitem", { name: /App/ }).className).toContain("min-h-11")
  })

  it("arrow keys move between component rows", () => {
    render(<ComponentTree nodes={NODES} defaultExpandedIds={["app"]} />)
    const first = screen.getByRole("treeitem", { name: /App/ })
    first.focus()
    fireEvent.keyDown(first, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("CheckoutPage")
  })

  it("example selects a component and variants are wired", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("treeitem", { name: /AppShell/ }))
    expect(screen.getByText(/LAST SELECTED: AppShell/)).toBeTruthy()
    expect(componentTreeVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})
