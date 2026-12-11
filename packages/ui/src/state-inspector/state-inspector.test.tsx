import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StateInspector } from "./state-inspector"
import { stateInspectorVariants } from "./state-inspector.variants"
import Example from "./examples/state-inspector"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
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

  it("follows the controlled selectedId prop and gives rows a 44px target", () => {
    const { container, rerender } = render(
      <StateInspector nodes={NODES} defaultExpandedIds={["session"]} selectedId="session" />,
    )
    const root = container.querySelector('[data-slot="state-inspector"]')
    expect(root?.getAttribute("data-selected")).toBe("session")
    const row = screen.getByRole("treeitem", { name: /session/ })
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("active:bg-accent")
    rerender(<StateInspector nodes={NODES} defaultExpandedIds={["session"]} selectedId="session.user" />)
    expect(root?.getAttribute("data-selected")).toBe("session.user")
    expect(screen.getByText(/SELECTED \/ session.user/)).toBeTruthy()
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

  it("living example moves selection on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      const { container } = render(<Example />)
      const root = container.querySelector('[data-slot="state-inspector"]')
      expect(root?.getAttribute("data-selected")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root?.getAttribute("data-selected")).toBe("session")
      expect(screen.getByText(/LAST SELECTED: session/)).toBeTruthy()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
