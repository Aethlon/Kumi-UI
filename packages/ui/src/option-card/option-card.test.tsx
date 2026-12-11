import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { OptionCard } from "./option-card"

afterEach(cleanup)

describe("OptionCard", () => {
  it("renders a pressable card that is not pressed by default", () => {
    render(<OptionCard title="Analytics" description="Dashboards" meta="+$6" />)
    const card = screen.getByRole("button", { name: /Analytics/ })
    expect(card.getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText("Dashboards")).toBeTruthy()
  })

  it("toggles pressed state on click uncontrolled", () => {
    const onSelectedChange = vi.fn()
    render(<OptionCard value="analytics" title="Analytics" onSelectedChange={onSelectedChange} />)
    const card = screen.getByRole("button", { name: /Analytics/ })
    fireEvent.click(card)
    expect(card.getAttribute("aria-pressed")).toBe("true")
    expect(onSelectedChange).toHaveBeenCalledWith(true, "analytics")
    fireEvent.click(card)
    expect(card.getAttribute("aria-pressed")).toBe("false")
  })

  it("announces the selected word, pops the check, and presses at scale(0.98)", () => {
    const { container } = render(<OptionCard value="analytics" title="Analytics" />)
    const card = screen.getByRole("button", { name: /Analytics/ })
    expect(card.className).toContain("min-h-11")
    expect(card.className).toContain("active:scale-[0.98]")
    expect(card.className).toContain("ease-[var(--ease-snappy)]")
    expect(screen.getByText("Not selected")).toBeTruthy()
    fireEvent.click(card)
    expect(screen.getByText("Selected")).toBeTruthy()
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })

  it("does not toggle while disabled", () => {
    const onSelectedChange = vi.fn()
    render(<OptionCard title="Analytics" disabled onSelectedChange={onSelectedChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Analytics/ }))
    expect(onSelectedChange).not.toHaveBeenCalled()
  })
})
