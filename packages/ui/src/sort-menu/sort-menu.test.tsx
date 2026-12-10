import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SortMenu } from "./sort-menu"
import { sortMenuVariants } from "./sort-menu.variants"
import Example from "./examples/sort-menu"

describe("SortMenu", () => {
  it("reports the chosen field and updates the trigger (uncontrolled)", () => {
    const onValueChange = vi.fn()
    render(<SortMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: /Sort by Name/ })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Size/ }))
    expect(onValueChange).toHaveBeenCalledWith("size", expect.objectContaining({ label: "Size" }))
    expect(trigger.textContent).toContain("Size")
  })

  it("reports direction changes", () => {
    const onDirectionChange = vi.fn()
    render(<SortMenu onDirectionChange={onDirectionChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Sort by/ }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Descending/ }))
    expect(onDirectionChange).toHaveBeenCalledWith("desc")
  })

  it("honors a controlled value and quiet variant", () => {
    render(<SortMenu value="priority" variant="quiet" />)
    expect(sortMenuVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: /Sort by Priority/ }).textContent).toContain("Priority")
  })

  it("example readout follows both choices", () => {
    render(<Example />)
    expect(screen.getByText("SORT / UPDATED DESC")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Sort by Last updated/ }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Ascending/ }))
    expect(screen.getByText("SORT / UPDATED ASC")).toBeTruthy()
  })
})
