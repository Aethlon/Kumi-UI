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
