import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MonthPicker } from "./month-picker"

describe("MonthPicker", () => {
  it("opens the grid and commits a YYYY-MM month", () => {
    const onValueChange = vi.fn()
    render(<MonthPicker label="Billing month" defaultValue="2027-01" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Billing month/ }))
    fireEvent.click(screen.getByRole("button", { name: "Mar" }))
    expect(onValueChange).toHaveBeenCalledWith("2027-03")
    expect(screen.getByRole("button", { name: /Billing month/ }).textContent).toContain("Mar 2027")
  })

  it("steps years and closes on Escape", () => {
    render(<MonthPicker label="Month" defaultValue="2027-01" />)
    fireEvent.click(screen.getByRole("button", { name: /Month/ }))
    fireEvent.click(screen.getByRole("button", { name: "Next year" }))
    expect(screen.getByRole("dialog").textContent).toContain("2028")
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeFalsy()
  })

  it("disables out-of-range months and clears the value", () => {
    const onValueChange = vi.fn()
    render(<MonthPicker label="Month" defaultValue="2027-06" min="2027-03" max="2027-09" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Month/ }))
    expect((screen.getByRole("button", { name: "Jan" }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onValueChange).toHaveBeenCalledWith(null)
  })
})
