import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { WeekPicker } from "./week-picker"

afterEach(cleanup)

describe("WeekPicker", () => {
  it("renders a radiogroup with the current week checked", () => {
    render(<WeekPicker label="Reporting week" defaultValue={{ year: 2026, week: 12 }} />)
    expect(screen.getByRole("radiogroup", { name: "Reporting week" })).toBeTruthy()
    const checked = screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true")
    expect(checked).toHaveLength(1)
    expect(screen.getByText("W12 / 2026")).toBeTruthy()
  })

  it("emits the picked week on click and on next-week", () => {
    const onValueChange = vi.fn()
    render(<WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Week 20 of 2026" }))
    expect(onValueChange).toHaveBeenCalledWith({ year: 2026, week: 20 })
    fireEvent.click(screen.getByRole("button", { name: "Next week" }))
    expect(onValueChange).toHaveBeenLastCalledWith({ year: 2026, week: 21 })
  })

  it("moves with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: "Week 12 of 2026" }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith({ year: 2026, week: 13 })
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Next week" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
