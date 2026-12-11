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

describe("TimeField state motion", () => {
  it("reports valid state with a popping status icon and a staged hint", () => {
    const { container, rerender } = render(
      <TimeField label="Start time" hint="Local time for the event." value="09:30" />,
    )
    expect(container.querySelector('[data-slot="time-field"]')?.getAttribute("data-state")).toBe("valid")
    const status = container.querySelector('[data-slot="time-field-status"]')
    expect(status?.getAttribute("data-state")).toBe("valid")
    expect(status?.className).toContain("s02-pop-in")
    const message = container.querySelector('[data-slot="time-field-message"]')
    expect(message?.getAttribute("data-state")).toBe("hint")
    expect((message as HTMLElement).style.gridTemplateRows).toBe("1fr")

    rerender(<TimeField label="Start time" hint="Local time for the event." value="" />)
    expect(container.querySelector('[data-slot="time-field"]')?.getAttribute("data-state")).toBe("idle")
  })

  it("stages the out-of-range error after blur", () => {
    const { container } = render(<TimeField label="Start time" max="17:00" />)
    const input = screen.getByLabelText(/Start time/)
    fireEvent.change(input, { target: { value: "18:30" } })
    fireEvent.blur(input)
    expect(container.querySelector('[data-slot="time-field"]')?.getAttribute("data-state")).toBe("error")
    expect(container.querySelector('[data-slot="time-field-message"]')?.getAttribute("data-state")).toBe("error")
    expect(container.querySelector('[data-slot="time-field-status"]')?.getAttribute("data-state")).toBe("error")
    expect(screen.getByRole("alert").textContent).toContain("on or before 17:00")
  })
})
