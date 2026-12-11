import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ViewSwitcher } from "./view-switcher"
import Example from "./examples/view-switcher"

describe("ViewSwitcher", () => {
  it("renders the example and the default mode readout", () => {
    render(<Example />)
    expect(screen.getByText("VIEW · LIST")).toBeTruthy()
    expect(screen.getAllByRole("button", { name: "List" })[0]?.getAttribute("aria-pressed")).toBe("true")
  })

  it("emits the chosen mode and marks it pressed", () => {
    const onValueChange = vi.fn()
    render(<ViewSwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Grid" }))
    expect(onValueChange).toHaveBeenCalledWith("grid")
    expect(screen.getByRole("button", { name: "Grid" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("is a no-op when the active mode is clicked again", () => {
    const onValueChange = vi.fn()
    render(<ViewSwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "List" }))
    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "List" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("respects a controlled value and disabled state", () => {
    render(<ViewSwitcher value="grid" disabled />)
    const grid = screen.getByRole("button", { name: "Grid" })
    expect(grid.getAttribute("aria-pressed")).toBe("true")
    expect((grid as HTMLButtonElement).disabled).toBe(true)
  })

  it("exposes the current mode on data-mode and moves it on selection", () => {
    const { container } = render(<ViewSwitcher />)
    const root = container.querySelector('[data-slot="view-switcher"]')
    expect(root?.getAttribute("data-mode")).toBe("list")
    fireEvent.click(screen.getByRole("button", { name: "Grid" }))
    expect(root?.getAttribute("data-mode")).toBe("grid")
  })

  it("living example autoplays and stages the collection swap in", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })

  it("exposes data-slot and the item label in icon-only mode", () => {
    const { container } = render(<ViewSwitcher iconOnly />)
    expect(container.querySelector('[data-slot="view-switcher"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Grid" })).toBeTruthy()
  })
})
