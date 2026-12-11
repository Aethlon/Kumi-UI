import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SeatPicker } from "./seat-picker"
import Example from "./examples/seat-picker"

afterEach(cleanup)

describe("SeatPicker", () => {
  it("shows the per-seat line and total for the default seats", () => {
    render(<SeatPicker pricePerSeat={12} defaultValue={3} />)
    expect(screen.getByText("3 × $12 / SEAT")).toBeTruthy()
    expect(screen.getByText("$36")).toBeTruthy()
  })

  it("updates the total when seats are added", () => {
    const onValueChange = vi.fn()
    render(<SeatPicker pricePerSeat={12} defaultValue={2} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }))
    expect(onValueChange).toHaveBeenCalledWith(3)
    expect(screen.getByText("3 × $12 / SEAT")).toBeTruthy()
    expect(screen.getByText("$36")).toBeTruthy()
  })

  it("respects maxSeats", () => {
    render(<SeatPicker pricePerSeat={10} defaultValue={2} maxSeats={2} />)
    expect((screen.getByRole("button", { name: "Increase quantity" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("exposes seats/total state that tracks the stepper", () => {
    const { container } = render(<SeatPicker pricePerSeat={12} defaultValue={2} />)
    const root = container.querySelector('[data-slot="seat-picker"]') as HTMLElement
    expect(root.getAttribute("data-seats")).toBe("2")
    expect(root.getAttribute("data-total")).toBe("24")
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }))
    expect(root.getAttribute("data-seats")).toBe("3")
    expect(root.getAttribute("data-total")).toBe("36")
    expect(screen.getByText("$36").className).toContain("s02-pop-in")
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })
})
