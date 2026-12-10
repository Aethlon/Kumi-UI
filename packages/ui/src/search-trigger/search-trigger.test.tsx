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
})
