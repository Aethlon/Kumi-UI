import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DomTree } from "./dom-tree"
import { domTreeVariants } from "./dom-tree.variants"
import Example from "./examples/dom-tree"

const NODES = [
  { id: "form", tag: "form", attributes: { method: "post" }, children: [
    { id: "email", tag: "input", attributes: { type: "email", name: "email" } },
  ]},
]

describe("DomTree", () => {
  it("renders tags with attributes and shows selected-node detail", () => {
    const onSelectNode = vi.fn()
    render(<DomTree nodes={NODES} onSelectNode={onSelectNode} />)
    expect(screen.getAllByText(/form/)[0]).toBeTruthy()
    fireEvent.click(screen.getByRole("treeitem", { name: /input/ }))
    expect(onSelectNode).toHaveBeenCalled()
    expect(screen.getAllByText(/type="email"/).length).toBeGreaterThan(0)
  })

  it("arrow keys move between element rows", () => {
    render(<DomTree nodes={NODES} defaultExpandedIds={["form"]} />)
    const first = screen.getByRole("treeitem", { name: /form/ })
    first.focus()
    fireEvent.keyDown(first, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("input")
  })

  it("example and variants are wired", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }))
    fireEvent.click(screen.getByRole("treeitem", { name: /main/ }))
    expect(screen.getByText(/LAST SELECTED: main/)).toBeTruthy()
    expect(domTreeVariants({ size: "sm" })).toContain("text-xs")
  })
})
