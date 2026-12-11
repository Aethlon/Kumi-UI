import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SearchTrigger } from "./search-trigger"
import { searchTriggerVariants } from "./search-trigger.variants"
import Example from "./examples/search-trigger"

describe("SearchTrigger", () => {
  it("renders a search button with a shortcut hint", () => {
    render(<SearchTrigger placeholder="Search docs" />)
    expect(screen.getByRole("button", { name: "Search docs" })).toBeTruthy()
    expect(screen.getByText("/")).toBeTruthy()
  })

  it("calls onOpen when activated", () => {
    const onOpen = vi.fn()
    render(<SearchTrigger onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("supports meta badge, hidden shortcut and quiet variant", () => {
    render(<SearchTrigger meta="248" shortcut={null} variant="quiet" />)
    expect(screen.getByText("248")).toBeTruthy()
    expect(screen.queryByText("/")).toBeNull()
    expect(searchTriggerVariants({ variant: "panel" })).toContain("rounded-2xl")
  })

  it("example readout toggles state", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Search docs" }))
    expect(screen.getByText("SEARCH / OPEN")).toBeTruthy()
  })

  it("carries a 44px touch target and press feedback", () => {
    render(<SearchTrigger placeholder="Search docs" />)
    const trigger = screen.getByRole("button", { name: "Search docs" })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("focus-visible:ring-3")
    expect(searchTriggerVariants({ size: "lg" })).toContain("sm:min-h-10")
  })

  it("example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Search docs" }))
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
