import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RadioCard } from "./radio-card"

afterEach(cleanup)

describe("RadioCard", () => {
  it("renders radio semantics with title and description", () => {
    render(<RadioCard value="pro" title="Pro" description="For teams" meta="$20" />)
    const card = screen.getByRole("radio", { name: "Pro" })
    expect(card.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("For teams")).toBeTruthy()
  })

  it("checks on click and reports its value uncontrolled", () => {
    const onCheckedChange = vi.fn()
    render(<RadioCard value="pro" title="Pro" onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true")
    expect(onCheckedChange).toHaveBeenCalledWith(true, "pro")
  })

  it("exposes checked/disabled state, press feedback and a printed Selected word", () => {
    const { container } = render(<RadioCard value="pro" title="Pro" meta="$20" />)
    const card = container.querySelector('[data-slot="radio-card"]') as HTMLElement
    expect(card.getAttribute("data-checked")).toBeNull()
    expect(card.className).toContain("active:scale-[0.99]")
    expect(card.className).toContain("focus-within:ring-3")
    expect(card.className).toContain("min-h-11")
    const word = Array.from(card.querySelectorAll("span")).find((s) => s.textContent === "Selected")
    expect(word?.className).toContain("opacity-0")

    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(card.getAttribute("data-checked")).toBe("true")
    expect(word?.className).toContain("opacity-100")
    expect(word?.className).toContain("text-brand")
  })

  it("stays unchecked when controlled unchecked and does not fire while disabled", () => {
    const onCheckedChange = vi.fn()
    const { rerender } = render(
      <RadioCard value="pro" title="Pro" checked={false} onCheckedChange={onCheckedChange} />,
    )
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(onCheckedChange).toHaveBeenCalledWith(true, "pro")
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("false")
    rerender(<RadioCard value="pro" title="Pro" checked disabled onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
  })
})
