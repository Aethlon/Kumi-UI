import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import * as React from "react"

import { UnreadBadge } from "./unread-badge"
import Example from "./examples/unread-badge"

function Harness() {
  const [count, setCount] = React.useState(3)
  return (
    <div>
      <UnreadBadge count={count} />
      <button type="button" onClick={() => setCount(0)}>clear</button>
    </div>
  )
}

describe("UnreadBadge", () => {
  it("renders a capped count pill with an accessible label", () => {
    const { container } = render(<UnreadBadge count={120} />)
    expect(screen.getByText("99+")).toBeTruthy()
    expect(screen.getByLabelText("120 unread messages")).toBeTruthy()
    const root = container.querySelector('[data-slot="unread-badge"]')
    expect(root?.getAttribute("data-count")).toBe("120")
    expect(root?.getAttribute("data-shape")).toBe("pill")
    expect(container.querySelector('[data-slot="unread-badge-pill"]')?.className).toContain("s02-pop-in")
  })

  it("re-keys the pill when the count changes so the delta settles in", () => {
    const { container, rerender } = render(<UnreadBadge count={3} />)
    expect(screen.getByText("3")).toBeTruthy()
    rerender(<UnreadBadge count={12} />)
    expect(screen.getByText("12")).toBeTruthy()
    expect(container.querySelector('[data-slot="unread-badge"]')?.getAttribute("data-count")).toBe("12")
    expect(container.querySelector('[data-slot="unread-badge-pill"]')?.textContent).toBe("12")
  })
  it("renders nothing at zero and clears when count drops", () => {
    render(<Harness />)
    expect(screen.getByText("3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "clear" }))
    expect(screen.queryByText("3")).toBeNull()
  })
  it("renders a dot when dot is set", () => {
    const { container } = render(<UnreadBadge dot />)
    expect(container.querySelector('[data-shape="dot"]')).toBeTruthy()
    expect(screen.getByText("Unread")).toBeTruthy()
    expect(container.querySelector('[data-shape="dot"] [aria-hidden]')?.className).toContain("s02-breathe")
  })
})

describe("UnreadBadgeExample", () => {
  it("starts at 3 unread and hands the loop over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("3", { selector: "[aria-label='3 unread messages']" })).toBeTruthy()
    const root = container.querySelector("[data-example='unread-badge']") as Element
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-handover")).toBe("true")
  })
})
