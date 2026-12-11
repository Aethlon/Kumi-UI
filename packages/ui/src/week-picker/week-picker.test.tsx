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

  describe("micro-interactions", () => {
    it("pops the readout on selection change and re-reveals the grid on year change", () => {
      const { container, rerender } = render(
        <WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} />,
      )
      const readout = container.querySelector('[data-slot="week-picker"] .s02-pop-in')
      expect(readout?.textContent).toContain("W12 / 2026")

      fireEvent.click(screen.getByRole("radio", { name: "Week 20 of 2026" }))
      expect(screen.getByText("W20 / 2026")).toBeTruthy()

      rerender(<WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} value={{ year: 2027, week: 1 }} />)
      expect(screen.getByText("W01 / 2027")).toBeTruthy()
      expect(screen.getByRole("radio", { name: "Week 1 of 2027" }).getAttribute("aria-checked")).toBe("true")
    })

    it("gives week and step targets 44px touch size with press polish", () => {
      render(<WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} />)
      const week = screen.getByRole("radio", { name: "Week 12 of 2026" })
      expect(week.className).toContain("min-h-11")
      expect(week.className).toContain("min-w-11")
      expect(week.className).toContain("active:scale-[0.98]")
      for (const name of ["Previous week", "Next week"]) {
        const nav = screen.getByRole("button", { name })
        expect(nav.className).toContain("size-11")
        expect(nav.className).toContain("active:scale-[0.98]")
      }
    })

    it("disables every control while disabled", () => {
      render(<WeekPicker label="Week" defaultValue={{ year: 2026, week: 12 }} disabled />)
      expect((screen.getByRole("button", { name: "Previous week" }) as HTMLButtonElement).disabled).toBe(true)
      expect((screen.getByRole("button", { name: "Next week" }) as HTMLButtonElement).disabled).toBe(true)
      expect((screen.getByRole("radio", { name: "Week 12 of 2026" }) as HTMLButtonElement).disabled).toBe(true)
    })
  })
})
