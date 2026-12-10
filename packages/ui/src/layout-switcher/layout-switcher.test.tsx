import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LayoutSwitcher } from "./layout-switcher"
import Example from "./examples/layout-switcher"

describe("LayoutSwitcher", () => {
  it("renders the example and the default layout readout", () => {
    render(<Example />)
    expect(screen.getByText("LAYOUT · SINGLE")).toBeTruthy()
    expect(screen.getByText("Single pane")).toBeTruthy()
  })

  it("emits split and marks it pressed", () => {
    const onValueChange = vi.fn()
    render(<LayoutSwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Split" }))
    expect(onValueChange).toHaveBeenCalledWith("split")
    expect(screen.getByRole("button", { name: "Split" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("is a no-op on the active mode and honors controlled + disabled", () => {
    const onValueChange = vi.fn()
    render(<LayoutSwitcher value="stacked" onValueChange={onValueChange} disabled />)
    const stacked = screen.getByRole("button", { name: "Stacked" })
    fireEvent.click(stacked)
    expect(onValueChange).not.toHaveBeenCalled()
    expect(stacked.getAttribute("aria-pressed")).toBe("true")
    expect((stacked as HTMLButtonElement).disabled).toBe(true)
  })

  it("exposes data-slot", () => {
    const { container } = render(<LayoutSwitcher />)
    expect(container.querySelector('[data-slot="layout-switcher"]')).toBeTruthy()
  })
})
