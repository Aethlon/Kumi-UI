import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { IconPicker } from "./icon-picker"
import Example from "./examples/icon-picker"

afterEach(cleanup)

describe("IconPicker", () => {
  it("renders a radiogroup grid with the selected icon checked", () => {
    render(<IconPicker label="Pick an icon" defaultValue="star" />)
    expect(screen.getByRole("radiogroup", { name: "Pick an icon" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: "Star" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("star")).toBeTruthy()
  })

  it("gives cells a 44px touch target with press feedback and stages the grid entrance", () => {
    const { container } = render(<IconPicker label="Pick an icon" defaultValue="star" />)
    const cell = screen.getByRole("radio", { name: "Star" })
    expect(cell.className).toContain("size-11")
    expect(cell.className).toContain("active:scale-[0.94]")
    expect(cell.className).toContain("ring-1")
    const group = container.querySelector('[role="radiogroup"]')
    expect(group?.className).toContain("s02-list-in")
    expect(group?.className).toContain("overscroll-contain")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
