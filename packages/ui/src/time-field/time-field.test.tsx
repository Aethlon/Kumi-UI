import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TimeField } from "./time-field"

describe("TimeField", () => {
  it("renders a labelled native time input", () => {
    render(<TimeField label="Start time" />)
    const input = screen.getByLabelText(/Start time/) as HTMLInputElement
    expect(input.type).toBe("time")
  })

  it("flags an empty required time after blur", () => {
    render(<TimeField label="Start time" required />)
    const input = screen.getByLabelText(/Start time/)
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("Choose a time")
  })

  it("validates against max after blur", () => {
    render(<TimeField label="Start time" max="17:00" />)
    const input = screen.getByLabelText(/Start time/)
    fireEvent.change(input, { target: { value: "18:30" } })
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("on or before 17:00")
  })

  it("accepts an in-range time and reports it", () => {
    const onValueChange = vi.fn()
    render(<TimeField label="Start time" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Start time/)
    fireEvent.change(input, { target: { value: "09:30" } })
    fireEvent.blur(input)
    expect(input.getAttribute("aria-invalid")).toBeFalsy()
    expect(onValueChange).toHaveBeenCalledWith("09:30")
  })
})
