import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DensityMenu } from "./density-menu"
import { densityMenuVariants } from "./density-menu.variants"
import Example from "./examples/density-menu"

describe("DensityMenu", () => {
  it("reports the chosen density and updates the trigger (uncontrolled)", () => {
    const onValueChange = vi.fn()
    render(<DensityMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Density Comfortable" })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Compact/ }))
    expect(onValueChange).toHaveBeenCalledWith("compact", expect.objectContaining({ label: "Compact" }))
    expect(trigger.textContent).toContain("Compact")
  })

  it("honors a controlled value", () => {
    render(<DensityMenu value="spacious" variant="quiet" />)
    expect(densityMenuVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: "Density Spacious" }).textContent).toContain("Spacious")
  })

  it("example readout follows selection", () => {
    render(<Example />)
    expect(screen.getByText("DENSITY / COMFORTABLE")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Density Comfortable" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Spacious/ }))
    expect(screen.getByText("DENSITY / SPACIOUS")).toBeTruthy()
  })
})
