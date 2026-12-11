import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DateField } from "./date-field"

describe("DateField", () => {
  it("renders a labelled native date input", () => {
    render(<DateField label="Start date" />)
    const input = screen.getByLabelText(/Start date/) as HTMLInputElement
    expect(input.type).toBe("date")
  })

  it("flags an empty required date after blur", () => {
    render(<DateField label="Start date" required />)
    const input = screen.getByLabelText(/Start date/)
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("Choose a date")
  })

  it("validates against min after blur", () => {
    render(<DateField label="Start date" min="2026-01-01" />)
    const input = screen.getByLabelText(/Start date/)
    fireEvent.change(input, { target: { value: "2020-06-15" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("on or after 2026-01-01")
  })

  it("accepts an in-range date and reports it", () => {
    const onValueChange = vi.fn()
    render(<DateField label="Start date" min="2026-01-01" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Start date/)
    fireEvent.change(input, { target: { value: "2026-12-10" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("2026-12-10")
  })

  it("stages the hint reveal, keeps a 44px group, and names the valid state in text", () => {
    const { container } = render(<DateField label="Start date" defaultValue="2026-12-10" hint="First day." />)
    const message = container.querySelector('[data-slot="date-field-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("[grid-template-rows:1fr]")
    expect(container.innerHTML).toContain("min-h-11")
    expect(screen.getByText("Valid date")).toBeTruthy()
  })

  it("opens the message region for the error after blur", () => {
    const { container } = render(<DateField label="Start date" required />)
    fireEvent.blur(screen.getByLabelText(/Start date/))
    const message = container.querySelector('[data-slot="date-field-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.innerHTML).toContain("bg-rx-rose")
  })
})
