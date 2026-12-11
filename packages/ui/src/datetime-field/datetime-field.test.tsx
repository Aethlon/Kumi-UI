import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DatetimeField } from "./datetime-field"

describe("DatetimeField", () => {
  it("renders a labelled native datetime-local input", () => {
    render(<DatetimeField label="Starts at" />)
    const input = screen.getByLabelText(/Starts at/) as HTMLInputElement
    expect(input.type).toBe("datetime-local")
  })

  it("flags an empty required datetime after blur", () => {
    render(<DatetimeField label="Starts at" required />)
    const input = screen.getByLabelText(/Starts at/)
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("date and time")
  })

  it("validates against min after blur", () => {
    render(<DatetimeField label="Starts at" min="2026-01-01T00:00" />)
    const input = screen.getByLabelText(/Starts at/)
    fireEvent.change(input, { target: { value: "2020-06-15T10:00" } })
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("on or after")
  })

  it("accepts an in-range datetime and reports it", () => {
    const onValueChange = vi.fn()
    render(<DatetimeField label="Starts at" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Starts at/)
    fireEvent.change(input, { target: { value: "2026-12-10T09:30" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("2026-12-10T09:30")
  })

  it("stages the hint reveal, keeps a 44px group, and names the valid state in text", () => {
    const { container } = render(<DatetimeField label="Starts at" defaultValue="2026-12-10T09:30" hint="Local time." />)
    const message = container.querySelector('[data-slot="datetime-field-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true")
    expect(message.className).toContain("[grid-template-rows:1fr]")
    expect(container.innerHTML).toContain("min-h-11")
    expect(screen.getByText("Valid date and time")).toBeTruthy()
  })
})
