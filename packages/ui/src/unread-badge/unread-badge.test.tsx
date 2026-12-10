import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import * as React from "react"

import { UnreadBadge } from "./unread-badge"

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
    render(<UnreadBadge count={120} />)
    expect(screen.getByText("99+")).toBeTruthy()
    expect(screen.getByLabelText("120 unread messages")).toBeTruthy()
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
  })
})
