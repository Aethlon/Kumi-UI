import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ToggleCard } from "./toggle-card"

afterEach(cleanup)

describe("ToggleCard", () => {
  it("renders a switch off by default with its title", () => {
    render(<ToggleCard title="Email notifications" description="Daily digest" />)
    const toggle = screen.getByRole("switch", { name: "Email notifications" })
    expect(toggle.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("Daily digest")).toBeTruthy()
  })

  it("toggles once when the switch itself is clicked", () => {
    const onCheckedChange = vi.fn()
    render(<ToggleCard title="Email" onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("switch", { name: "Email" }))
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("switch", { name: "Email" }).getAttribute("aria-checked")).toBe("true")
  })

  it("toggles when the card body is clicked", () => {
    const onCheckedChange = vi.fn()
    render(<ToggleCard title="Email" description="Daily digest" onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByText("Daily digest"))
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it("does not toggle while disabled", () => {
    const onCheckedChange = vi.fn()
    render(<ToggleCard title="Email" disabled onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("switch", { name: "Email" }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})

describe("ToggleCard state motion", () => {
  it("prints On/Off with a tinted dot and data-checked as state flips", () => {
    const { container, rerender } = render(<ToggleCard title="Email" checked={false} />)
    const root = () => container.querySelector('[data-slot="toggle-card"]')
    const state = () => container.querySelector('[data-slot="toggle-card-state"]')
    expect(root()?.getAttribute("data-checked")).toBeNull()
    expect(state()?.textContent).toContain("Off")
    expect(state()?.firstElementChild?.className).toContain("bg-muted-foreground/40")
    expect(root()?.className).toContain("focus-within:ring-3")

    rerender(<ToggleCard title="Email" checked />)
    expect(root()?.getAttribute("data-checked")).toBe("true")
    expect(state()?.textContent).toContain("On")
    expect(state()?.firstElementChild?.className).toContain("bg-rx-emerald")
  })

  it("marks the disabled state on the root", () => {
    const { container } = render(<ToggleCard title="Email" disabled />)
    expect(container.querySelector('[data-slot="toggle-card"]')?.getAttribute("data-disabled")).toBe("true")
  })
})
