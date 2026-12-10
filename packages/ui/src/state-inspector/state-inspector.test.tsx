import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StateInspector } from "./state-inspector"
import { stateInspectorVariants } from "./state-inspector.variants"
import Example from "./examples/state-inspector"

const NODES = [
  { id: "session", label: "session", value: { a: 1 }, children: [
    { id: "session.user", label: "user", value: "ada@kumi.dev" },
    { id: "session.mfa", label: "mfa", value: true },
  ]},
]

describe("StateInspector", () => {
  it("expands a node and formats values by type", () => {
    render(<StateInspector nodes={NODES} defaultExpandedIds={[]} />)
    expect(screen.getByText("{1 keys}")).toBeTruthy()
    fireEvent.click(screen.getByRole("treeitem", { name: /session/ }))
    expect(screen.getByText('"ada@kumi.dev"')).toBeTruthy()
    expect(screen.getByText("true")).toBeTruthy()
  })

  it("filters by search and moves with arrow keys", () => {
    render(<StateInspector nodes={NODES} defaultExpandedIds={["session"]} />)
    fireEvent.change(screen.getByLabelText("Filter state keys"), { target: { value: "mfa" } })
    expect(screen.getByText("true")).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Filter state keys"), { target: { value: "" } })
    const first = screen.getByRole("treeitem", { name: /session/ })
    first.focus()
    fireEvent.keyDown(first, { key: "ArrowDown" })
    expect(document.activeElement?.textContent).toContain("user")
  })

  it("example reports selection and expand-all works", () => {
    const onSelectNode = vi.fn()
    render(<StateInspector nodes={NODES} onSelectNode={onSelectNode} />)
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }))
    fireEvent.click(screen.getByRole("treeitem", { name: /user/ }))
    expect(onSelectNode).toHaveBeenCalled()
    expect(stateInspectorVariants()).toContain("bg-card")
    render(<Example />)
    expect(screen.getByText(/LAST SELECTED/)).toBeTruthy()
  })
})
