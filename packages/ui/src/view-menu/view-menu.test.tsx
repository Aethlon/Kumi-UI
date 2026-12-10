import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ViewMenu } from "./view-menu"
import { viewMenuVariants } from "./view-menu.variants"
import Example from "./examples/view-menu"

describe("ViewMenu", () => {
  it("reports the chosen layout and updates the trigger (uncontrolled)", () => {
    const onValueChange = vi.fn()
    render(<ViewMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "View as List" })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Board/ }))
    expect(onValueChange).toHaveBeenCalledWith("board", expect.objectContaining({ label: "Board" }))
    expect(trigger.textContent).toContain("Board")
  })

  it("honors a controlled value", () => {
    render(<ViewMenu value="table" variant="quiet" />)
    expect(viewMenuVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: "View as Table" }).textContent).toContain("Table")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    expect(screen.getByText("VIEW / LIST")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "View as List" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Cards/ }))
    expect(screen.getByText("VIEW / CARDS")).toBeTruthy()
  })
})
