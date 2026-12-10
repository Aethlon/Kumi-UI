import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FlagToggle } from "./flag-toggle"
import { flagToggleVariants } from "./flag-toggle.variants"
import Example from "./examples/flag-toggle"

describe("FlagToggle", () => {
  it("toggles uncontrolled state and reports the change", () => {
    const onCheckedChange = vi.fn()
    render(<FlagToggle label="New checkout" flagKey="flags/checkout.v2" onCheckedChange={onCheckedChange} />)
    const sw = screen.getByRole("switch", { name: "New checkout" })
    expect(sw.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("flags/checkout.v2")).toBeTruthy()
    fireEvent.click(sw)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("switch", { name: "New checkout" }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("ON")).toBeTruthy()
  })

  it("respects controlled state and disabled", () => {
    render(<FlagToggle label="Locked flag" checked disabled />)
    const sw = screen.getByRole("switch", { name: "Locked flag" })
    expect(sw.getAttribute("data-disabled")).not.toBeNull()
    fireEvent.click(sw)
    expect(sw.getAttribute("aria-checked")).toBe("true")
    expect(flagToggleVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example readout follows the switch", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: "New checkout flow" }))
    expect(screen.getByText("CHECKOUT.V2 / ON")).toBeTruthy()
  })
})
