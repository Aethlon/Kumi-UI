import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { BigNumber } from "./big-number"

afterEach(cleanup)

describe("BigNumber", () => {
  it("renders a grouped value, unit and positive delta", () => {
    const { container } = render(
      <BigNumber label="Active sessions" value={128492} unit="users" delta={12.4} caption="vs. previous 30 days" />,
    )
    expect(container.querySelector('[data-slot="big-number"]')).toBeTruthy()
    expect(screen.getByText("128,492")).toBeTruthy()
    expect(screen.getByText("users")).toBeTruthy()
    expect(screen.getByText("+12.4%")).toBeTruthy()
    expect(screen.getByText("vs. previous 30 days")).toBeTruthy()
    expect(container.querySelector('[data-slot="big-number-delta"]')?.getAttribute("data-tone")).toBe("positive")
  })

  it("renders a negative delta as a down trend", () => {
    const { container } = render(<BigNumber value={104208} delta={-3.1} />)
    expect(screen.getByText("-3.1%")).toBeTruthy()
    expect(container.querySelector('[data-slot="big-number-delta"]')?.getAttribute("data-tone")).toBe("negative")
  })

  it("hides the pill at zero delta and formats decimals", () => {
    const { container } = render(<BigNumber value={98.4} decimals={2} delta={0} />)
    expect(screen.getByText("98.40")).toBeTruthy()
    expect(container.querySelector('[data-slot="big-number-delta"]')).toBeNull()
  })

  it("replays the value entrance when the value changes", () => {
    const { container, rerender } = render(<BigNumber value={100} delta={5} />)
    const before = container.querySelector('[data-slot="big-number-value"]')
    expect(before?.className).toContain("s02-dialog-in")
    rerender(<BigNumber value={250} delta={-2} />)
    expect(screen.getByText("250")).toBeTruthy()
    expect(container.querySelector('[data-slot="big-number-delta"]')?.getAttribute("data-tone")).toBe("negative")
  })

  it("passes string values through unchanged", () => {
    render(<BigNumber value="1.2M" />)
    expect(screen.getByText("1.2M")).toBeTruthy()
  })
})

describe("BigNumber example", () => {
  it("switches readings", async () => {
    const { default: Example } = await import("./examples/big-number")
    render(<Example />)
    expect(screen.getByText("128,492")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Switch reading" }))
    expect(screen.getByText("104,208")).toBeTruthy()
  })
})
