import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { YearPicker } from "./year-picker"

describe("YearPicker", () => {
  it("opens the grid and commits a year number", () => {
    const onValueChange = vi.fn()
    render(<YearPicker label="Fiscal year" defaultValue={2027} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Fiscal year/ }))
    fireEvent.click(screen.getByRole("button", { name: "2029" }))
    expect(onValueChange).toHaveBeenCalledWith(2029)
    expect(screen.getByRole("button", { name: /Fiscal year/ }).textContent).toContain("2029")
  })

  it("steps decades and closes on Escape", () => {
    render(<YearPicker label="Year" defaultValue={2027} />)
    fireEvent.click(screen.getByRole("button", { name: /Year/ }))
    fireEvent.click(screen.getByRole("button", { name: "Next decade" }))
    expect(screen.getByRole("dialog").textContent).toContain("2032–2043")
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeFalsy()
  })

  it("disables out-of-range years and clears the value", () => {
    const onValueChange = vi.fn()
    render(<YearPicker label="Year" defaultValue={2027} min={2024} max={2028} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Year/ }))
    expect((screen.getByRole("button", { name: "2023" }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onValueChange).toHaveBeenCalledWith(null)
  })
})
