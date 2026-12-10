import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DensitySwitcher } from "./density-switcher"
import Example from "./examples/density-switcher"

describe("DensitySwitcher", () => {
  it("renders the example and the default density readout", () => {
    render(<Example />)
    expect(screen.getByText("DENSITY · COMFORTABLE")).toBeTruthy()
  })

  it("emits compact and marks it pressed", () => {
    const onValueChange = vi.fn()
    render(<DensitySwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Compact" }))
    expect(onValueChange).toHaveBeenCalledWith("compact")
    expect(screen.getByRole("button", { name: "Compact" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("shows dotmatrix codes and is a no-op on the active item", () => {
    const onValueChange = vi.fn()
    render(<DensitySwitcher onValueChange={onValueChange} />)
    expect(screen.getAllByText("COMF").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Comfortable" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("honors controlled value + disabled and exposes data-slot", () => {
    const { container } = render(<DensitySwitcher value="cozy" disabled />)
    expect(container.querySelector('[data-slot="density-switcher"]')).toBeTruthy()
    expect((screen.getByRole("button", { name: "Cozy" }) as HTMLButtonElement).disabled).toBe(true)
  })
})
