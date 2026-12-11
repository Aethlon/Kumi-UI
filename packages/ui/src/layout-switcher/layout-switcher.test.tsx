import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LayoutSwitcher } from "./layout-switcher"
import Example from "./examples/layout-switcher"

describe("LayoutSwitcher", () => {
  it("renders the example and the default layout readout", () => {
    render(<Example />)
    expect(screen.getByText("LAYOUT / SINGLE")).toBeTruthy()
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

  it("marks the pressed mode with a brand indicator beside its printed label", () => {
    render(<LayoutSwitcher />)
    const single = screen.getByRole("button", { name: "Single" })
    expect(single.getAttribute("aria-pressed")).toBe("true")
    expect(single.className).toContain("aria-pressed:text-brand")
    expect(single.className).toContain("min-h-11")
    expect(single.className).toContain("min-w-11")
  })

  it("exposes data-slot", () => {
    const { container } = render(<LayoutSwitcher />)
    expect(container.querySelector('[data-slot="layout-switcher"]')).toBeTruthy()
  })
})
