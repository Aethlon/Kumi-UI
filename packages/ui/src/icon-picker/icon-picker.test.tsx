import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { IconPicker } from "./icon-picker"

afterEach(cleanup)

describe("IconPicker", () => {
  it("renders a radiogroup grid with the selected icon checked", () => {
    render(<IconPicker label="Pick an icon" defaultValue="star" />)
    expect(screen.getByRole("radiogroup", { name: "Pick an icon" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: "Star" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("star")).toBeTruthy()
  })

  it("emits the picked icon value on click", () => {
    const onValueChange = vi.fn()
    render(<IconPicker label="Pick an icon" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Bell" }))
    expect(onValueChange).toHaveBeenCalledWith("bell")
  })

  it("filters by search", () => {
    render(<IconPicker label="Pick an icon" />)
    fireEvent.change(screen.getByLabelText("Search pick an icon"), { target: { value: "cal" } })
    expect(screen.getByRole("radio", { name: "Calendar" })).toBeTruthy()
    expect(screen.queryByRole("radio", { name: "Bell" })).toBeNull()
  })

  it("moves with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<IconPicker label="Pick an icon" defaultValue="star" onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: "Star" }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith("heart")
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<IconPicker label="Pick an icon" disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Bell" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
