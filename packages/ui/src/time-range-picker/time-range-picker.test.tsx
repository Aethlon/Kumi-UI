import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TimeRangePicker } from "./time-range-picker"

afterEach(cleanup)

describe("TimeRangePicker", () => {
  it("renders start and end selects with a span readout", () => {
    render(<TimeRangePicker label="Working hours" defaultValue={{ start: "09:00", end: "17:00" }} />)
    expect(screen.getByLabelText("Start time hour")).toBeTruthy()
    expect(screen.getByLabelText("End time hour")).toBeTruthy()
    expect(screen.getByText("09:00 – 17:00 · 8h 0m")).toBeTruthy()
  })

  it("emits the new range when the start hour changes", () => {
    const onValueChange = vi.fn()
    render(<TimeRangePicker defaultValue={{ start: "09:00", end: "17:00" }} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Start time hour"), { target: { value: "10" } })
    expect(onValueChange).toHaveBeenCalledWith({ start: "10:00", end: "17:00" })
  })

  it("flags an end before the start", () => {
    render(<TimeRangePicker defaultValue={{ start: "17:00", end: "09:00" }} />)
    expect(screen.getByRole("alert").textContent).toContain("End time must be after start time")
  })

  it("blocks changes while disabled", () => {
    const onValueChange = vi.fn()
    render(<TimeRangePicker defaultValue={{ start: "09:00", end: "17:00" }} disabled onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Start time hour"), { target: { value: "10" } })
    expect(onValueChange).not.toHaveBeenCalled()
  })
})

describe("TimeRangePicker state motion", () => {
  it("reports span minutes and an emerald readout dot when valid", () => {
    const { container } = render(<TimeRangePicker defaultValue={{ start: "09:00", end: "17:00" }} />)
    const root = container.querySelector('[data-slot="time-range-picker"]')
    expect(root?.getAttribute("data-span-minutes")).toBe("480")
    expect(root?.getAttribute("data-invalid")).toBeNull()
    const readout = container.querySelector('[data-slot="time-range-picker-readout"]')
    expect(readout?.firstElementChild?.className).toContain("bg-rx-emerald")
    const message = container.querySelector('[data-slot="time-range-picker-message"]')
    expect(message?.getAttribute("data-state")).toBe("hidden")
    expect((message as HTMLElement).style.gridTemplateRows).toBe("0fr")
  })

  it("stages the invalid message and flips the readout dot to rose", () => {
    const { container, rerender } = render(<TimeRangePicker value={{ start: "09:00", end: "17:00" }} />)
    rerender(<TimeRangePicker value={{ start: "17:00", end: "09:00" }} />)
    const root = container.querySelector('[data-slot="time-range-picker"]')
    expect(root?.getAttribute("data-invalid")).toBe("true")
    expect(root?.getAttribute("data-span-minutes")).toBeNull()
    const readout = container.querySelector('[data-slot="time-range-picker-readout"]')
    expect(readout?.getAttribute("data-invalid")).toBe("true")
    expect(readout?.firstElementChild?.className).toContain("bg-rx-rose")
    const message = container.querySelector('[data-slot="time-range-picker-message"]')
    expect(message?.getAttribute("data-state")).toBe("error")
    expect((message as HTMLElement).style.gridTemplateRows).toBe("1fr")
    expect(screen.getByRole("alert").textContent).toContain("End time must be after start time")
  })
})
